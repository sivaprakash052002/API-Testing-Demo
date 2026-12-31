const Ajv = require('ajv');
import { expect } from '@playwright/test'

export class utilMethods{
    ajv = new Ajv();
    validate;
    isValid;
    async schemaCheck(responseJson,expected){
        this.validate = this.ajv.compile(expected);
        this.isValid = this.validate(responseJson);
        expect.soft(this.isValid, `Schema errors: ${JSON.stringify(this.validate.errors)}`).toBe(true)
    }
    async responceCheck(response,CodeExpected,messageExpected){
        expect.soft(response.responseCode).toBe(CodeExpected)
        expect.soft(response.message).toBe(messageExpected)
        
    }
    async statusCodeCheck(statusCode,expected){
        expect.soft(statusCode).toBe(expected)
    }
}