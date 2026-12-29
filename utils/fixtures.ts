import { test as base } from "@playwright/test"
import { RequestHandler } from '../utils/request-handler';

export type TestOptions = {
    api:RequestHandler
}

export const test = base.extend<{ api: RequestHandler }>({
    api: async ({}, use) => {
        const requestHandler = new RequestHandler()
        await use(requestHandler)    

    }
})