import { app, connectDB } from '@fdfs/backend';
// @ts-ignore
import type { NextApiRequest, NextApiResponse } from 'next';

export const config = {
    api: {
        bodyParser: false,
        externalResolver: true,
    },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    await connectDB();
    // Express's request handler can use Next.js req/res objects
    // But type signatures might differ slightly (Express extends http.IncomingMessage)
    // Casting to any resolves TS errors for now
    (app as any)(req, res);
}
