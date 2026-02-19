import { z } from 'zod';
import { 
  insertMoodSchema, 
  insertDiagnosticSchema, 
  insertJournalSchema, 
  insertPostSchema, 
  insertCommentSchema,
  moodEntries,
  diagnosticResults,
  challenges,
  journalEntries,
  posts,
  comments,
  therapists
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  })
};

export const api = {
  moods: {
    list: {
      method: 'GET' as const,
      path: '/api/moods' as const,
      responses: {
        200: z.array(z.custom<typeof moodEntries.$inferSelect>()),
        401: errorSchemas.unauthorized
      }
    },
    create: {
      method: 'POST' as const,
      path: '/api/moods' as const,
      input: insertMoodSchema,
      responses: {
        201: z.custom<typeof moodEntries.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized
      }
    }
  },
  diagnostics: {
    history: {
      method: 'GET' as const,
      path: '/api/diagnostics' as const,
      responses: {
        200: z.array(z.custom<typeof diagnosticResults.$inferSelect>()),
        401: errorSchemas.unauthorized
      }
    },
    create: {
      method: 'POST' as const,
      path: '/api/diagnostics' as const,
      input: insertDiagnosticSchema,
      responses: {
        201: z.custom<typeof diagnosticResults.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized
      }
    }
  },
  challenges: {
    list: {
      method: 'GET' as const,
      path: '/api/challenges' as const,
      responses: {
        200: z.array(z.custom<typeof challenges.$inferSelect>()),
      }
    },
    complete: {
      method: 'POST' as const,
      path: '/api/challenges/:id/complete' as const,
      responses: {
        200: z.object({ success: z.boolean(), xpEarned: z.number() }),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound
      }
    }
  },
  journal: {
    list: {
      method: 'GET' as const,
      path: '/api/journal' as const,
      responses: {
        200: z.array(z.custom<typeof journalEntries.$inferSelect>()),
        401: errorSchemas.unauthorized
      }
    },
    create: {
      method: 'POST' as const,
      path: '/api/journal' as const,
      input: insertJournalSchema,
      responses: {
        201: z.custom<typeof journalEntries.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/journal/:id' as const,
      responses: {
        204: z.void(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound
      }
    }
  },
  community: {
    list: {
      method: 'GET' as const,
      path: '/api/community/posts' as const,
      input: z.object({
        topic: z.string().optional()
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof posts.$inferSelect>()),
      }
    },
    create: {
      method: 'POST' as const,
      path: '/api/community/posts' as const,
      input: insertPostSchema,
      responses: {
        201: z.custom<typeof posts.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized
      }
    },
    like: {
      method: 'POST' as const,
      path: '/api/community/posts/:id/like' as const,
      responses: {
        200: z.custom<typeof posts.$inferSelect>(),
        404: errorSchemas.notFound
      }
    }
  },
  therapists: {
    list: {
      method: 'GET' as const,
      path: '/api/therapists' as const,
      input: z.object({
        search: z.string().optional()
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof therapists.$inferSelect>()),
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
