import { test, expect } from '@playwright/test'

test("Create and delete article", async ({ request }) => {
    const tokenResponse = await request.post("https://conduit-api.bondaracademy.com/api/users/login", {
        data: { "user": { "email": "cseritean@gmail.com", "password": "DUmmy387" } }
    })
    const tokenResponseJSON = await tokenResponse.json()
    console.log(tokenResponseJSON)
    const authToken ='Token ' + tokenResponseJSON.user.token
    console.log(authToken)

    const newArticleResponse = await request.post('https://conduit-api.bondaracademy.com/api/articles/', {
        data: {
            "article": {
                "title": "Test_Title_The2nd",
                "description": "About another test",
                "body": "The article is about the testing, part 2",
                "tagList": [
                    "TestTag"
                ]
            }
        },
        headers:{
            Authorization: authToken

        }
    })
    const newArticleResponseJSON = await newArticleResponse.json()
    console.log(newArticleResponseJSON)
    expect(newArticleResponse.status()).toEqual(201)
    expect(newArticleResponseJSON.article.title).toEqual('Test_Title_The2nd')

    const slugID = newArticleResponseJSON.article.slug

    const articleResponse = await request.get('https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0', {
        headers: {
            Authorization: authToken
        }
    })
    const articleResponseJSON = await articleResponse.json()
    expect(articleResponse.status()).toEqual(200)
    expect(articleResponseJSON.articles[0].title).toEqual('Test_Title_The2nd')

    const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugID}`, {
        headers: {
            Authorization: authToken
        }
    })
    expect(deleteArticleResponse.status()).toEqual(204)

})