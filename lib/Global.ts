import {Page} from '@playwright/test';

export class Global
{
    constructor(public page:Page)
        {

        }

   public url: string="https://sureshitacademy.in/hrms/index.php";
   public username: string="sureshit";
   public password: string="sureshit"; 
   public emp_firstname:string="RO";
   public emp_lastname:string="KO";

   public textbox_loginname:string="//input[@type='text']";
   public textbox_password :string="//input[@type='password']";
   public button_login:string="//input[@type='Submit']";
   public button_logout:string="//a[.='Logout']";

   public frame_empInfo:string="//iframe[@name='rightMenu']";
   public button_add:string="//input[@value='Add']";
   public textbox_firstname:string="//input[@name='txtEmpFirstName']";
   public textbox_lastname:string="//input[@name='txtEmpLastName']";
   public button_save:string="//input[@value='Save']";


   
}