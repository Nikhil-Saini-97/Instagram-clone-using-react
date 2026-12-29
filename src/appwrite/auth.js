import conf from '../conf/conf'
import { Client, Account, ID } from "appwrite";

class auth {
    client = new Client();
    account;

    constructor() {
        this.client.setEndpoint(conf.appwriteUrl);
        this.client.setProject(conf.appwriteProjectId);
        this.account = new Account(client);
    }

    async createAccount({email, password, name}) {
        try {
            const userAccount = await this.account.create({ID.unique(), email, password, name});
            if(userAccount) {
                // means direcly login the user:
                return this.login({email, password});
            }
            else {
                return userAccount;
            }
        } catch (error) {
            console.log("Error :: APPWRITE AUTH SERVICE :: Create Account ::" , error);
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Error :: APPWRITE AUTH SERVICE :: get current user ::" , error);

        }
    }

    async login({email, password}) {
        try {
            const user = await this.account.CreateEmailPasswordSession({email, password});
        } catch (error) {
            console.log("Error :: APPWRITE AUTH SERVICE :: Login ::" , error);
        }
    }

    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
        console.log("Error :: APPWRITE AUTH SERVICE :: logout ::" , error);

        }
    }

}

const authService = new auth();
export default authService;