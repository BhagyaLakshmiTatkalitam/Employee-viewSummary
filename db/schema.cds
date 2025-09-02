using { northwind as external } from '../srv/external/northwind';
namespace db;
//@cds.persistence.skip
define view HiredPerMonth as select from external.Employees {
  key month(HireDate) as Month : Integer,
      count(*) as Count        : Integer
} group by month(HireDate);
//@cds.persistence.skip
define view BornPerMonth as select from external.Employees {
  key month(BirthDate) as Month : Integer,
      count(*) as Count         : Integer
} group by month(BirthDate);
