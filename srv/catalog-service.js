const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { Employees,HiredPerMonth, BornPerMonth } = this.entities;

    // Connect to the external northwind service (matches cds.requires.northwind)
    const northwind = await cds.connect.to('northwind');

    // Forward any READ on Employees to the external service
    this.on('READ', Employees, async req => {
        return await northwind.run(req.query);
    });
	this.on('READ', 'HiredPerMonth', async () => {
        const employees = await northwind.run(SELECT.from('Employees'));
        const grouped = {};
        employees.forEach(e => {
            if (e.HireDate) {
                const m = new Date(e.HireDate).getMonth() + 1;
                grouped[m] = (grouped[m] || 0) + 1;
            }
        });
        return Object.entries(grouped).map(([Month, Count]) => ({ Month: +Month, Count }));
    });

    this.on('READ', 'BornPerMonth', async () => {
        const employees = await northwind.run(SELECT.from('Employees'));
        const grouped = {};
        employees.forEach(e => {
            if (e.BirthDate) {
                const m = new Date(e.BirthDate).getMonth() + 1;
                grouped[m] = (grouped[m] || 0) + 1;
            }
        });
        return Object.entries(grouped).map(([Month, Count]) => ({ Month: +Month, Count }));
    });
    
});
