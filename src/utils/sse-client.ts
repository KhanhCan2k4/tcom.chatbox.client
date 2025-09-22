/**
 * until parse sse
 */
export interface SSEPayload<T = unknown> {
  id?: string;
  event: string;
  data: T;
  raw: string;
}

export interface SSEOptions {
  onopen?: (evt: {}) => void;
  onmessage?: (evt: SSEPayload) => void;
  onerror?: (evt: { error: unknown }) => void;
  onclose?: (evt: {}) => void;
}

export interface SSEClient {
  start: () => Promise<void>;
  addEventListener: (eventName: string, fn: (evt: any) => void) => void;
  removeEventListener: (eventName: string, fn: (evt: any) => void) => void;
  once: (eventName: string, fn: (evt: any) => void) => void;
  close: () => void;
}

export function createSSEReader(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  opts: SSEOptions = {}
): SSEClient {
  const decoder = new TextDecoder("utf-8");
  let buffer = "";
  let closed = false;

  const listeners = new Map<string, Set<(evt: any) => void>>();
  const onceListeners = new Map<string, Set<(evt: any) => void>>();

  const dispatch = (eventName: string, payload: any) => {
    // call on<Event>
    const handlerKey = `on${eventName}` as keyof SSEOptions;
    const handler = opts[handlerKey];
    if (typeof handler === "function") {
      try {
        (handler as any)(payload);
      } catch (e) {
        console.error(e);
      }
    }

    const set = listeners.get(eventName);
    if (set) {
      for (const fn of Array.from(set)) {
        try {
          fn(payload);
        } catch (e) {
          console.error(e);
        }
      }
    }

    const onceSet = onceListeners.get(eventName);
    if (onceSet) {
      for (const fn of Array.from(onceSet)) {
        try {
          fn(payload);
        } catch (e) {
          console.error(e);
        }
      }
      onceListeners.delete(eventName);
    }
  };

  function parseBlock(block: string) {
    const lines = block.split(/\r?\n/);
    let event: string | undefined;
    let id: string | undefined;
    const dataParts: string[] = [];

    for (const rawLine of lines) {
      if (rawLine === "" || rawLine.startsWith(":")) continue;
      const idx = rawLine.indexOf(":");
      let field = rawLine;
      let value = "";
      if (idx >= 0) {
        field = rawLine.slice(0, idx);
        value = rawLine.slice(idx + 1);
        if (value.startsWith(" ")) value = value.slice(1);
      }

      if (field === "event") {
        event = value;
      } else if (field === "data") {
        dataParts.push(value);
      } else if (field === "id") {
        id = value;
      } else if (field === "retry") {
        const num = parseInt(value, 10);
        if (!Number.isNaN(num)) {
          dispatch("retry", { retry: num });
        }
      }
    }

    if (dataParts.length === 0) return;

    const rawData = dataParts.join("\n");
    let parsed: unknown = rawData;
    try {
      parsed = JSON.parse(rawData);
    } catch {
      // leave as string
    }

    const payload: SSEPayload = {
      id,
      event: event || "message",
      data: parsed,
      raw: rawData,
    };
    dispatch(payload.event, payload);
  }

  async function start() {
    try {
      dispatch("open", {});
      while (!closed) {
        const { value, done } = await reader.read();
        if (done) {
          buffer += decoder.decode(); // flush
          if (buffer.trim()) {
            const blocks = buffer.split(/\r?\n\r?\n/);
            for (const b of blocks) {
              if (b.trim()) parseBlock(b);
            }
          }
          dispatch("close", {});
          break;
        }
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split(/\r?\n\r?\n/);
        buffer = parts.pop() || "";
        for (const p of parts) {
          if (p.trim()) parseBlock(p);
        }
      }
    } catch (err) {
      if (!closed) {
        dispatch("error", { error: err });
      }
      closed = true;
    }
  }

  return {
    start,
    addEventListener(eventName, fn) {
      if (!listeners.has(eventName)) listeners.set(eventName, new Set());
      listeners.get(eventName)!.add(fn);
    },
    removeEventListener(eventName, fn) {
      listeners.get(eventName)?.delete(fn);
    },
    once(eventName, fn) {
      if (!onceListeners.has(eventName)) onceListeners.set(eventName, new Set());
      onceListeners.get(eventName)!.add(fn);
    },
    close() {
      closed = true;
      try {
        reader.cancel();
      } catch {}
    },
  };
}
