import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ReportGenerationPanel = () => {
  const [reportConfig, setReportConfig] = useState({
    dateFrom: '2024-10-01',
    dateTo: '2024-10-14',
    reportType: 'summary',
    format: 'excel',
    includeCharts: true,
    includeBranding: true
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const reportTypes = [
    { id: 'summary', label: 'Summary Report', description: 'Overall attendance statistics' },
    { id: 'detailed', label: 'Detailed Report', description: 'Individual attendance records' },
    { id: 'analytics', label: 'Analytics Report', description: 'Trends and patterns analysis' },
    { id: 'compliance', label: 'Compliance Report', description: 'Regulatory compliance data' }
  ];

  const formatOptions = [
    { id: 'excel', label: 'Excel (.xlsx)', icon: 'FileSpreadsheet' },
    { id: 'pdf', label: 'PDF (.pdf)', icon: 'FileText' },
    { id: 'csv', label: 'CSV (.csv)', icon: 'Database' }
  ];

  const handleConfigChange = (key, value) => {
    setReportConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
    
    // Mock download
    const fileName = `attendance_report_${reportConfig?.dateFrom}_to_${reportConfig?.dateTo}.${reportConfig?.format === 'excel' ? 'xlsx' : reportConfig?.format}`;
    console.log(`Downloading: ${fileName}`);
  };

  const handleScheduleReport = () => {
    console.log('Scheduling report with config:', reportConfig);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon name="FileBarChart" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Generate Reports</h3>
          <p className="text-sm text-muted-foreground">Create customized attendance reports</p>
        </div>
      </div>
      <div className="space-y-6">
        {/* Date Range */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="From Date"
            type="date"
            value={reportConfig?.dateFrom}
            onChange={(e) => handleConfigChange('dateFrom', e?.target?.value)}
          />
          <Input
            label="To Date"
            type="date"
            value={reportConfig?.dateTo}
            onChange={(e) => handleConfigChange('dateTo', e?.target?.value)}
          />
        </div>

        {/* Report Type */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Report Type</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {reportTypes?.map((type) => (
              <div
                key={type?.id}
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  reportConfig?.reportType === type?.id
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onClick={() => handleConfigChange('reportType', type?.id)}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    reportConfig?.reportType === type?.id
                      ? 'border-primary bg-primary' :'border-muted-foreground'
                  }`}>
                    {reportConfig?.reportType === type?.id && (
                      <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                    )}
                  </div>
                  <span className="font-medium text-foreground">{type?.label}</span>
                </div>
                <p className="text-sm text-muted-foreground ml-6">{type?.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Format Selection */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Export Format</label>
          <div className="flex flex-wrap gap-3">
            {formatOptions?.map((format) => (
              <div
                key={format?.id}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border cursor-pointer transition-colors ${
                  reportConfig?.format === format?.id
                    ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50'
                }`}
                onClick={() => handleConfigChange('format', format?.id)}
              >
                <Icon name={format?.icon} size={16} />
                <span className="text-sm font-medium">{format?.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Options */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-foreground">Additional Options</label>
          
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="includeCharts"
              checked={reportConfig?.includeCharts}
              onChange={(e) => handleConfigChange('includeCharts', e?.target?.checked)}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
            />
            <label htmlFor="includeCharts" className="text-sm text-foreground">
              Include charts and visualizations
            </label>
          </div>

          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="includeBranding"
              checked={reportConfig?.includeBranding}
              onChange={(e) => handleConfigChange('includeBranding', e?.target?.checked)}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
            />
            <label htmlFor="includeBranding" className="text-sm text-foreground">
              Include institutional branding
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleGenerateReport}
            loading={isGenerating}
            iconName="Download"
            iconPosition="left"
            className="flex-1"
          >
            {isGenerating ? 'Generating...' : 'Generate & Download'}
          </Button>
          
          <Button
            variant="outline"
            onClick={handleScheduleReport}
            iconName="Clock"
            iconPosition="left"
            className="flex-1"
          >
            Schedule Report
          </Button>
        </div>

        {/* Preview Info */}
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div className="text-sm">
              <p className="text-foreground font-medium mb-1">Report Preview</p>
              <p className="text-muted-foreground">
                {reportTypes?.find(t => t?.id === reportConfig?.reportType)?.label} from{' '}
                {new Date(reportConfig.dateFrom)?.toLocaleDateString()} to{' '}
                {new Date(reportConfig.dateTo)?.toLocaleDateString()} in{' '}
                {formatOptions?.find(f => f?.id === reportConfig?.format)?.label} format
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportGenerationPanel;