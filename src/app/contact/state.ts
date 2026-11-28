export interface InquiryState {
  status: "idle" | "submitting" | "success" | "error";
  errors?: Record<string, string>;
  message?: string;
}

export const EMPTY_STATE: InquiryState = { status: "idle" };
