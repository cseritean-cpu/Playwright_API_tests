import { test } from '../utils/fixtures';
import { expect } from '../utils/custom-expect';

let authToken: string

test.beforeAll('Get Token', async ({ api }) => {
    const tokenResponse = await api
        .path("/users/login")
        .body({ "user": { "email": "cseritean@gmail.com", "password": "DUmmy387" } })
        .postRequest(200)
    authToken = 'Token ' + tokenResponse.user.token
})


test('Get Articles', async ({ api }) => {

    const response = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(response.articlesCount).shouldEqual(10)
    expect(response.articles.length).toBeLessThanOrEqual(10)
})

test('Get Test tags', async ({ api }) => {
    const response = await api
        .path('/tags')
        .getRequest(200)

    expect(response.tags[0]).shouldEqual('Test')
    expect(response.tags.length).toBeLessThanOrEqual(10)
})

test("Create and delete article", async ({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "Test_Title_The2nd", "description": "About another test", "body": "The article is about the testing, part 2", "tagList": ["TestTag"] } })
        .postRequest(201)
    expect(createArticleResponse.article.title).shouldEqual('Test_Title_The2nd')
    const slugID = createArticleResponse.article.slug

    const articleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    expect(articleResponse.articles[0].title).shouldEqual('Test_Title_The2nd')

    await api
        .path(`/articles/${slugID}`)
        .headers({ Authorization: authToken })
        .deleteRequest(204)

    const articleResponseBis = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    expect(articleResponseBis.articles[0].title).not.shouldEqual('Test_Title_The2nd')
})

test("Create, Update and Delete article", async ({ api }) => {
    const createArticleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "Test_Title_The3rd", "description": "About another test", "body": "The article is about the testing, part 2", "tagList": ["TestTag"] } })
        .postRequest(201)
    expect(createArticleResponse.article.title).shouldEqual('Test_Title_The3rd')
    const slugID = createArticleResponse.article.slug

    const updateArticleResponse = await api
        .path(`/articles/${slugID}`)
        .headers({ Authorization: authToken })
        .body({ "article": { "title": "Test_Title_The3rd_Modified", "description": "Update: About another test", "body": "The article is about the testing, part 3", "tagList": ["TestTag"] } })
        .putRequest(200)

    expect(updateArticleResponse.article.title).shouldEqual('Test_Title_The3rd_Modified')
    const newSlugId = await updateArticleResponse.article.slug


    const articleResponse = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    expect(articleResponse.articles[0].title).shouldEqual('Test_Title_The3rd_Modified')

    await api
        .path(`/articles/${newSlugId}`)
        .headers({ Authorization: authToken })
        .deleteRequest(204)

    const articleResponseBis = await api
        .path('/articles')
        .headers({ Authorization: authToken })
        .params({ limit: 10, offset: 0 })
        .getRequest(200)
    expect(articleResponseBis.articles[0].title).not.shouldEqual('Test_Title_The3rd_Modified')
})