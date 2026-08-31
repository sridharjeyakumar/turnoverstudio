export interface Lead {
  name: string;
  email: string;
  message: string;
  source?: string;
  createdAt: Date;
}

export function buildLead(input: {
  name: string;
  email: string;
  message: string;
  source?: string;
}): Lead {
  return {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    message: input.message.trim(),
    source: input.source?.trim() || "website",
    createdAt: new Date()
  };
}
