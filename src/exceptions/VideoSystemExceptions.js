export class VideoSystemException extends Error {
  constructor(message) {
    super(message);
    this.name = "VideoSystemException";
  }
}
