export class GoogleMyBusinessService {
  private locationId: string;

  constructor(locationId: string) {
    this.locationId = locationId;
  }

  async replyToReview(reviewId: string, replyText: string) {
    console.log(`[Google My Business] Replying to review ${reviewId} at ${this.locationId}`);
    return {
      success: true,
      platform: "Google My Business",
      reviewId,
      replyText
    };
  }
}
