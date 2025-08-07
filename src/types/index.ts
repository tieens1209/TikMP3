export interface VideoConversionRequest {
    tiktokUrl: string;
}

export interface VideoConversionResponse {
    success: boolean;
    message: string;
    mp3Url?: string;
}