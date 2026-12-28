import { test, expect } from '@playwright/test';
import { Requesthandler } from '../utils/request-handler';

test('first test', async ({ }) => {

    const api = new Requesthandler()

    api
        .url("https://conduit-api.bondaracademy.com/api")
        .path('/articles')
        .params({limit:10, offset: 0})
        .headers({Authorization: "authToken"})
        .body({ "user": { "email": "cseritean@gmail.com", "password": "DUmmy387" }})

})