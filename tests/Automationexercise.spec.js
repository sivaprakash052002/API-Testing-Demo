import { test, expect } from '@playwright/test'
const getSchema = require('../schema/getScehma.json')
const getToPostSchema = require('../schema/getToPost.json')
const getBrandSchema = require('../schema/getBrandSchema.json')
const searchProductSchema = require('../schema/searchProductSchema.json')
const post_withSearchProduct = require('../API Requests/POST_withSearchProduct.json')
const validLogin = require("../API Requests/ValidLogin")
const WithoutEmailLogin = require("../API Requests/WithoutEmailLogin.json")
const InvalidLogin = require("../API Requests/InvalidLogin.json")
import tags from '../Utils/Tags.js'
const accountCrea = require("../API Requests/AccountCreation.json")

const Ajv = require('ajv');
import utils from '../Utils/utils.js'
import { Requests } from '../Utils/requests.js'
import { utilMethods } from '../Utils/utilMethods.js'

test('API 1: Get All Products List', async ({ request }, testInfo) => {
    console.log("\n-----Test 1: API 1: Get All Products List -----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.post("https://automationexercise.com/api/productsList", { request });
    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getSchema)
    utils.statusLog(testInfo.status, "Schema")
    console.log("\n")
    console.log("git check")
    console.log("gti check 2")
});

test('API 2: POST To All Products List', async ({ request }, testInfo) => {
    console.log("\n-----Test 2: POST To All Products List-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.post("https://automationexercise.com/api/productsList", { request })
    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getToPostSchema)
    utils.statusLog(testInfo.status, "Schema")
    await utilmethods.responceCheck(req.responseJson, 405, "This request method is not supported.")
    utils.statusLog(testInfo.status, "Response")
    console.log("\n")

});

test('API 3: Get All Brands List', async ({ request }, testInfo) => {
    console.log("\n-----Test 3: Get All Brands List-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.get("https://automationexercise.com/api/brandsList", { request })
    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getBrandSchema)
    utils.statusLog(testInfo.status, "Schema")
    console.log("\n")
});
test('API 4: PUT To All Brands List', async ({ request }, testInfo) => {
    console.log("\n-----Test 4: PUT To All Brands List-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.put("https://automationexercise.com/api/brandsList", { request })
    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getToPostSchema)
    utils.statusLog(testInfo.status, "Schema")
    await utilmethods.responceCheck(req.responseJson, 405, "This request method is not supported.")
    utils.statusLog(testInfo.status, "Response")
    console.log("\n")
});
test('API 5: POST To Search Product', async ({ request }, testInfo) => {
    console.log("\n-----Test 5: POST To Search Product-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.post("https://automationexercise.com/api/searchProduct", { request }, post_withSearchProduct)

    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, searchProductSchema)
    utils.statusLog(testInfo.status, "Schema")
    console.log("\n")

});
test('API 6: POST To Search Product without search_product parameter', async ({ request }, testInfo) => {
    console.log("\n-----Test 6: POST To Search Product without search_product parameter-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.post("https://automationexercise.com/api/searchProduct", { request })

    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getToPostSchema)
    utils.statusLog(testInfo.status, "Schema")
    await utilmethods.responceCheck(req.responseJson, 400, "Bad request, search_product parameter is missing in POST request.")
    utils.statusLog(testInfo.status, "Response")
    console.log("\n")


});
test('API 7: POST To Verify Login with valid details', async ({ request }, testInfo) => {
    console.log("\n-----Test 7: POST To Verify Login with valid details-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.post("https://automationexercise.com/api/verifyLogin", { request }, validLogin)

    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getToPostSchema)
    utils.statusLog(testInfo.status, "Schema")
    await utilmethods.responceCheck(req.responseJson, 200, "User exists!")
    utils.statusLog(testInfo.status, "Response")
    console.log("\n")


});

test('API 8: POST To Verify Login without email parameter', async ({ request }, testInfo) => {
    console.log("\n-----Test 8: POST To Verify Login without email parameter-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.post("https://automationexercise.com/api/verifyLogin", { request }, WithoutEmailLogin)

    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getToPostSchema)
    utils.statusLog(testInfo.status, "Schema")
    await utilmethods.responceCheck(req.responseJson, 400, "Bad request, email or password parameter is missing in POST request.")
    utils.statusLog(testInfo.status, "Response")
    console.log("\n")

});
test('API 9: DELETE To Verify Login', async ({ request }, testInfo) => {
    console.log("\n-----Test 9: DELETE To Verify Login-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.delete("https://automationexercise.com/api/verifyLogin", { request }, InvalidLogin)

    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getToPostSchema)
    utils.statusLog(testInfo.status, "Schema")
    await utilmethods.responceCheck(req.responseJson, 405, "This request method is not supported.")
    utils.statusLog(testInfo.status, "Response")
    console.log("\n")


});
test('API 10: POST To Verify Login with invalid details', async ({ request }, testInfo) => {
    console.log("\n-----Test 10: POST To Verify Login with invalid detailsr-----\n")
    const req = new Requests()
    const utilmethods = new utilMethods()
    await req.post("https://automationexercise.com/api/verifyLogin", { request }, InvalidLogin)

    await utilmethods.statusCodeCheck(req.statusCode, 200)
    utils.statusLog(testInfo.status, "Status code")
    await utilmethods.schemaCheck(req.responseJson, getToPostSchema)
    utils.statusLog(testInfo.status, "Schema")
    await utilmethods.responceCheck(req.responseJson, 404, "User not found!")
    utils.statusLog(testInfo.status, "Response")
    console.log("\n")

});

// test('API 11: POST To Create/Register User Account', {tag: [tags.accountCreation]}, async ({ request }, testInfo) => {
//     console.log("\n-----Test 11: POST To Create/Register User Account-----\n")
//     const req=new Requests()
//     await req.post("https://automationexercise.com/api/createAccount",{request},accountCrea)
//     expect.soft(req.statusCode).toBe(200)
//     utils.statusLog(testInfo.status, "Status code")
//     const ajv = new Ajv();
//     const validate = ajv.compile(getToPostSchema);
//     const isValid = validate(req.responseJson);
//     // Pass validate.errors in the failure message so debugging is easy
//     await expect.soft(isValid, `Schema errors: ${JSON.stringify(validate.errors)}`).toBe(true)
//     utils.statusLog(testInfo.status, "Schema")
//     expect.soft(req.responseJson.responseCode).toBe(404)
//     expect.soft(req.message).toBe("User not found!")
//     utils.statusLog(testInfo.status, "Response")
// });
