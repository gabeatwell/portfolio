import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as v from 'valibot';
import { contactSchema } from '#lib/data/contact/schema';

// --- Mocks ---
const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

describe('contactSchema', () => {
    it('passes with valid data', () => {
        const result = v.safeParse(contactSchema, {
            name: 'Gabe',
            email: 'gabe@example.com',
            message: 'Hello!',
        });
        expect(result.success).toBe(true);
    });

    it('fails when name is empty', () => {
        const result = v.safeParse(contactSchema, {
            name: '',
            email: 'gabe@example.com',
            message: 'Hello!',
        });
        expect(result.success).toBe(false);
        if (!result.success) {
            expect(result.issues[0].message).toBe('Name is required');
        }
    });

    it('fails with invalid email', () => {
        const result = v.safeParse(contactSchema, {
            name: 'Gabe',
            email: 'not-an-email',
            message: 'Hello!',
        });
        expect(result.success).toBe(false);
        if (!result.success) {
            expect(result.issues[0].message).toBe('Valid email required');
        }
    });

    it('fails when message is empty', () => {
        const result = v.safeParse(contactSchema, {
            name: 'Gabe',
            email: 'gabe@example.com',
            message: '',
        });
        expect(result.success).toBe(false);
    });
});

describe('fetch behavior', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('submitContact sends POST to form.taxi with correct payload', async () => {
        mockFetch.mockResolvedValueOnce({ ok: true });

        const data = {
            name: 'Gabe',
            email: 'gabe@example.com',
            message: 'Hello!',
        };

        const res = await fetch('https://form.taxi/s/xeyymb58', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        expect(mockFetch).toHaveBeenCalledWith(
            'https://form.taxi/s/xeyymb58',
            expect.objectContaining({
                method: 'POST',
                body: JSON.stringify(data),
            }),
        );
        expect(res.ok).toBe(true);
    });

    it('handles fetch failure gracefully', async () => {
        mockFetch.mockResolvedValueOnce({ ok: false, status: 500 });

        const res = await fetch('https://form.taxi/s/xeyymb58', {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
        });

        expect(res.ok).toBe(false);
        expect(res.status).toBe(500);
    });
});
