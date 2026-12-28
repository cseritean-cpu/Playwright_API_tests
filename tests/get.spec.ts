import { test, expect } from "@playwright/test"


test ("Get request Tags", async ({ request }) => {
    const tagsResponse = await request.get('https://conduit-api.bondaracademy.com/api/tags')
    const tagsResponseJSON = await tagsResponse.json()

    expect(tagsResponse.status()).toEqual(200)
    expect(tagsResponseJSON.tags[0]).toEqual('Test')
    expect(tagsResponseJSON.tags.length).toBeLessThanOrEqual(10)
    console.log(tagsResponseJSON)

})

test ("Get request Articles", async ({ request }) => {
    const articleResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0')
    const articleResponseJSON = await articleResponse.json()

    expect(articleResponse.status()).toEqual(200)
    expect(articleResponseJSON.articlesCount).toEqual(10)
    expect(articleResponseJSON.articles.length).toBeLessThanOrEqual(10)
 })