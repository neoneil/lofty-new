function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export const env = {
  // =========================================
  // Public
  // =========================================

  siteUrl: requiredEnv("NEXT_PUBLIC_SITE_URL"),

  supabaseUrl: requiredEnv("NEXT_PUBLIC_SUPABASE_URL"),

  supabasePublishableKey: requiredEnv(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
  ),

  zoomClientId: requiredEnv(
    "NEXT_PUBLIC_ZOOM_CLIENT_ID"
  ),

  // =========================================
  // Private
  // =========================================

  supabaseSecretKey: requiredEnv(
    "SUPABASE_SECRET_KEY"
  ),

  openaiApiKey: requiredEnv(
    "OPENAI_API_KEY"
  ),

  resendApiKey: requiredEnv(
    "RESEND_API_KEY"
  ),

  contactFromEmail: requiredEnv(
    "CONTACT_FROM_EMAIL"
  ),

  contactToEmail: requiredEnv(
    "CONTACT_TO_EMAIL"
  ),

  zoomServerClientId: requiredEnv(
    "ZOOM_CLIENT_ID"
  ),

  zoomClientSecret: requiredEnv(
    "ZOOM_CLIENT_SECRET"
  ),
};

