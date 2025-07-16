export class Feedback {
    feedbackId?: number;
    user:{
        userId: number;
        username: string;
    };
    feedbackText: string;
    date: Date;
}
    