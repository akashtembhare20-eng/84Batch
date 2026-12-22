import {test} from '@playwright/test';
import { General } from '../lib/General';

test('@Smoke_TC_001-Login_Logout',async({page})=>{

    let obj = new General(page);
    await obj.openApplication();
    await obj.Login();
    await obj.Logout();
    console.log("Execution Completed");
    
});
