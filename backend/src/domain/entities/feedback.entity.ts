export class Feedback {
  constructor(
    public readonly id: string,
    public readonly content: string,
    public readonly createdAt: Date,
  ) {}
}