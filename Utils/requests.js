
// async function getRequest(URL,{ request }) {
//         const response = await request.get(URL, {

//             headers: {
//                 'Content-Type': 'application/x-www-form-urlencoded',
//             }
//         })
//         this.responseJson = await response.json();
//         this.statusCode = await response.status();
//     }

export class Requests {
    response;
    statusCode;
    responseJson;
    message;
    async post(URL, { request },body) {
        this.response = await request.post(URL, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            form:body
        })
        this.responseJson = await this.response.json();
        this.statusCode = await this.response.status();
        if('message' in this.responseJson)
        this.message = this.responseJson.message;
        //console.log(this.message);
    }
    async get(URL,{ request }) {
        this.response = await request.get(URL, {

            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            }
        })
        this.responseJson = await this.response.json();
        this.statusCode = await this.response.status();
        //console.log(this.statusCode);
    }
    async put(URL,{ request }) {
        this.response = await request.put(URL, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            }
        })
        this.responseJson = await this.response.json();
        this.statusCode = await this.response.status();
        if('message' in this.responseJson)
        this.message=this.responseJson.message
    }
    async delete(URL,{ request }) {
        this.response = await request.delete(URL, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            }
        })
        this.responseJson = await this.response.json();
        this.statusCode = await this.response.status();
        if('message' in this.responseJson)
        this.message=this.responseJson.message
    }
}
