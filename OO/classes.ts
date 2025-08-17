import { PeopleAccount } from "../src/class/PeopleAccount"
import { CompanyAccount } from "../src/class/CompanyAccount"

const peopleAccout: PeopleAccount = new PeopleAccount(1, 'Pedro', 10)
peopleAccout.deposit()

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
companyAccount.deposit()