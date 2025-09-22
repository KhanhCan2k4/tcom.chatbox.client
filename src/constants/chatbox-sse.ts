export enum ChatboxSseEvent {
  MESSAGE = "message",
  DELTA = "delta",
}

export enum ChatboxSseDataType {
  CREATED = "chat_created",
  COMPLETED = "message_stream_complete",
  TITLE_GENERATE = "title_generation",
}
