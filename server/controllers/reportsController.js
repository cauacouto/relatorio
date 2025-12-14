class ReportsController {
    constructor(reportModel) {
        this.reportModel = reportModel;
    }

    async createReport(req, res) {
        try {
            const { motorista, placa, firma, entreda, saida } = req.body;
            const newReport = await this.reportModel.create({
                motorista,
                placa,
                firma,
                entreda,
                saida
            });
            res.status(201).json(newReport);
        } catch (error) {
            res.status(500).json({ message: 'Error creating report', error });
        }
    }

    async getReports(req, res) {
        try {
            const reports = await this.reportModel.findAll();
            res.status(200).json(reports);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving reports', error });
        }
    }
}

export default ReportsController;