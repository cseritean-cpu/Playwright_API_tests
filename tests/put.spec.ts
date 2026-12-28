import { test, expect } from '@playwright/test'

test.beforeAll('run before all', async({}) => {
 console.log('This is executed before all tests')
})

test.afterAll('run after all', async({}) => {
  console.log('This is executed after all tests')
})

test("Modify article", async ({ request }) => {
    const tokenResponse = await request.post("https://conduit-api.bondaracademy.com/api/users/login", {
        data: { "user": { "email": "cseritean@gmail.com", "password": "DUmmy387" } }
    })
    const tokenResponseJSON = await tokenResponse.json()
    const authToken = 'Token ' + tokenResponseJSON.user.token

    const newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
        data: {
            "article": {
                "title": "Test_Title_Put",
                "description": "This will be modified",
                "body": "The article is about the put testing",
                "tagList": [
                    "TestTag"
                ]
            }
        },
        headers: {
            Authorization: authToken

        }
    })
    const newArticleResponseJSON = await newArticleResponse.json()
    expect(newArticleResponse.status()).toEqual(201)
    expect(newArticleResponseJSON.article.title).toEqual('Test_Title_Put')

    const slugID = newArticleResponseJSON.article.slug

    const updateArticleResponse = await request.put(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`, {
        data: {
            "article": {
                "title": "New_Test_Title_Put",
                "description": "This is modified",
                "body": "The article is about the put testing, updated",
                "tagList": [
                    "TestTag"
                ]
            }
        },
        headers: {
            Authorization: authToken

        }
    })
    const updateArticleResponseJSON = await updateArticleResponse.json()
    expect(updateArticleResponse.status()).toEqual(200)
    const newSlugId = await updateArticleResponseJSON.article.slug
    expect(updateArticleResponseJSON.article.title).toEqual('New_Test_Title_Put')

    const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${newSlugId}`, {
        headers: {
            Authorization: authToken
        }
    })
    expect(deleteArticleResponse.status()).toEqual(204)

})