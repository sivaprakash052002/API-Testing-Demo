import { expect } from '@playwright/test';
class testCaseStatusLog {
    statusLog(testCaseStatus,teseCaseDescr) {
        if (testCaseStatus == "passed") {
            console.log(`${teseCaseDescr} validation pass`)
        }
        else if (testCaseStatus == "failed") {
            console.log(`${teseCaseDescr} validation fail`)
        }
    }
}
export default new testCaseStatusLog;