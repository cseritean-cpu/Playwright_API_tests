import { test as base } from "@playwright/test"
import { RequestHandler } from '../utils/request-handler';
import { APILogger } from "./logger";
import { setCustomExpecctLogger } from "./custom-expect";

export type TestOptions = {
    api:RequestHandler
}

export const test = base.extend<TestOptions>({
    api: async ({request}, use) => {
        const baseUrl = "https://conduit-api.bondaracademy.com/api"
        const logger = new APILogger()
        setCustomExpecctLogger(logger)
        const requestHandler = new RequestHandler(request, baseUrl, logger)
        await use(requestHandler)    
    }
})