export type OtpChannel = 'email' | 'sms';

export type OtpPurpose = 'signup' | 'login' | 'password_reset' | 'phone_verify';

export interface OtpSendRequest {
  identifier: string;
  channel: OtpChannel;
  purpose: OtpPurpose;
}

export interface OtpVerifyRequest {
  identifier: string;
  code: string;
  purpose: OtpPurpose;
}

export interface OtpSendResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    expiresIn: number;
    channel: OtpChannel;
    previewUrl?: string;
    devCode?: string;
  };
}

export interface OtpVerifyResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    verified: boolean;
  };
}
