export interface InitialSetupStatus {
  available: boolean;
}

export interface InitialAdminRequest {
  environment: string;
  username: string;
  name: string;
  email: string;
  password: string;
  setupToken: string;
}
