using {northwind as external} from './external/northwind.csn';
using { db } from '../db/schema';

service CatalogService {
    entity HiredPerMonth as projection on db.BornPerMonth;
    entity BornPerMonth as projection on db.HiredPerMonth;
    entity Employees as projection on external.Employees

}