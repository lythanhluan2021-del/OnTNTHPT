/**
 * Kiểu tối thiểu cho Google Identity Services (accounts.google.com/gsi/client).
 * Chỉ khai báo đúng phần SINO dùng: initialize + renderButton.
 */
declare namespace google {
  namespace accounts {
    namespace id {
      interface CredentialResponse {
        credential: string;
        select_by?: string;
      }
      interface InitializeConfig {
        client_id: string;
        callback: (response: CredentialResponse) => void;
        auto_select?: boolean;
        ux_mode?: "popup" | "redirect";
      }
      interface ButtonConfig {
        type?: "standard" | "icon";
        theme?: "outline" | "filled_blue" | "filled_black";
        size?: "large" | "medium" | "small";
        text?: "signin_with" | "signup_with" | "continue_with" | "signin";
        shape?: "rectangular" | "pill" | "circle" | "square";
        logo_alignment?: "left" | "center";
        width?: number | string;
        locale?: string;
      }
      function initialize(config: InitializeConfig): void;
      function renderButton(parent: HTMLElement, options: ButtonConfig): void;
      function cancel(): void;
      function disableAutoSelect(): void;
    }
  }
}
