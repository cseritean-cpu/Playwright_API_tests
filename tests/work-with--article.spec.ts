import { test, expect } from '@playwright/test';

test('Create article', async ({page, request}) => {
    await page.goto('https://conduit.bondaracademy.com/');
    await page.getByText('New Article').click()
    await page.getByRole('textbox', {name: 'Article Title'}).fill('Playwright is awesome')
    await page.getByRole('textbox', {name: "What's this article about?"}).fill('We can use APIs in PLaywright')
    await page.getByRole('textbox', {name: 'Write your article (in markdown)'}).fill('Automate any web application in Playwright')
    await page.getByRole("button", {name: 'Publish Article'}). click()
    const createArticleResponse = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/')
    const articleResponseJSON = await createArticleResponse.json()
    const slugID = articleResponseJSON.article.slug

    await expect(page.locator('.article-page h1')).toContainText('Playwright is awesome')
    await page.getByText('Home').first().click()
    await expect(page.locator('.article-preview h1').first()).toContainText('Playwright is awesome')

        const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
        data: {
            "user": {
                "email": "cseritean@gmail.com",
                "password": "DUmmy387"
            }
        }
    })
    expect(loginResponse.status()).toEqual(200);
    const responseLoginJSON = await loginResponse.json()
    const token = responseLoginJSON.user.token
    console.log("Token: " + token)

    const deleteResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`, {
        headers: {
            Authorization: `Token ${token}`
        }

    })
    expect(deleteResponse.status()).toEqual(204); 


})




test('Delete article', async ({ page, request }) => {


    const loginResponse = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
        data: {
            "user": {
                "email": "cseritean@gmail.com",
                "password": "DUmmy387"
            }
        }
    })
    expect(loginResponse.status()).toEqual(200);
    const responseLoginJSON = await loginResponse.json()
    const token = responseLoginJSON.user.token
    console.log("Token: " + token)

    const newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles', {
        data: {
            "article": {
                "title": "A new title",
                "description": "The description",
                "body": "The body of the articol",
                "tagList": []
            }
        },
        headers: {
            Authorization: `Token ${token}`
        }
    })
    expect(newArticleResponse.status()).toEqual(201);

    // The app reads its login from localStorage, so log the browser in with the same token
    await page.addInitScript(jwt => window.localStorage.setItem('jwtToken', jwt), token)
    await page.goto('https://conduit.bondaracademy.com/');

    const articleTitles = page.locator('.preview-link h1')
    await articleTitles.filter({ hasText: "A new title" }).click()
    await page.getByRole('button', { name: 'Delete article' }).first().click()

    // Deleting redirects to the feed: wait for it to load, then check the article is gone
    await expect(articleTitles.first()).toBeVisible()
    await expect(articleTitles.filter({ hasText: "A new title" })).toHaveCount(0)
});
