import { expect as baseExpect } from "@playwright/test";
import { APILogger } from "./logger";

let apiLogger: APILogger

export const setCustomExpecctLogger = (logger: APILogger) => {
    apiLogger = logger
}

declare global {
    namespace PlaywrightTest {
        interface Matchers<R, T>{
            shouldEqual(expected: T):R
        }

    }
}

export const expect = baseExpect.extend({
    shouldEqual(received: any, expected: any) {
        let pass: boolean
        let logs: string = ""
        try {
            baseExpect(received).toEqual(expected)
            pass = true
            if (this.isNot) {
                logs = apiLogger.getrecentLogs()
            }
        } catch (e: any) {
            pass = false
            logs = apiLogger.getrecentLogs()
        }

        const hint = this.isNot ? 'not' : ''
        const message = this.utils.matcherHint('shouldEqual', undefined, undefined, { isNot: this.isNot }) +
            '\n\n' +
            `Expected: ${hint} ${this.utils.printExpected(expected)}\n` +
            `Received: ${this.utils.printReceived(received)}\n\n` +
            `Recent API Activity: \n ${logs}`
        return {
            message: () => message,
            pass
        }

    }
})