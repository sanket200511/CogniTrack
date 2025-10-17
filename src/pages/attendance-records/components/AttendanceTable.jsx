import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const AttendanceTable = ({ 
  records, 
  selectedRecords, 
  onSelectRecord, 
  onSelectAll, 
  onSort, 
  sortConfig,
  onEditRecord 
}) => {
  const [editingRecord, setEditingRecord] = useState(null);
  const [editStatus, setEditStatus] = useState('');

  const handleEdit = (record) => {
    setEditingRecord(record?.id);
    setEditStatus(record?.status);
  };

  const handleSaveEdit = (recordId) => {
    onEditRecord(recordId, editStatus);
    setEditingRecord(null);
    setEditStatus('');
  };

  const handleCancelEdit = () => {
    setEditingRecord(null);
    setEditStatus('');
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const getStatusBadge = (status, confidence) => {
    const statusConfig = {
      present: { 
        bg: 'bg-success/10', 
        text: 'text-success', 
        icon: 'CheckCircle' 
      },
      absent: { 
        bg: 'bg-error/10', 
        text: 'text-error', 
        icon: 'XCircle' 
      },
      late: { 
        bg: 'bg-warning/10', 
        text: 'text-warning', 
        icon: 'Clock' 
      }
    };

    const config = statusConfig?.[status] || statusConfig?.absent;

    return (
      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-md ${config?.bg}`}>
        <Icon name={config?.icon} size={14} className={config?.text} />
        <span className={`text-xs font-medium ${config?.text} capitalize`}>
          {status}
        </span>
        {confidence && (
          <span className="text-xs text-muted-foreground ml-1">
            ({confidence}%)
          </span>
        )}
      </div>
    );
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={selectedRecords?.length === records?.length && records?.length > 0}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                  className="mx-auto"
                />
              </th>
              {[
                { key: 'name', label: 'Name' },
                { key: 'date', label: 'Date' },
                { key: 'time', label: 'Time' },
                { key: 'status', label: 'Status' },
                { key: 'confidence', label: 'Confidence' },
                { key: 'session', label: 'Session' }
              ]?.map((column) => (
                <th 
                  key={column?.key}
                  className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/70 transition-colors"
                  onClick={() => onSort(column?.key)}
                >
                  <div className="flex items-center space-x-2">
                    <span>{column?.label}</span>
                    <Icon 
                      name={getSortIcon(column?.key)} 
                      size={14} 
                      className="text-muted-foreground" 
                    />
                  </div>
                </th>
              ))}
              <th className="w-24 px-4 py-3 text-center text-sm font-medium text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {records?.map((record) => (
              <tr 
                key={record?.id} 
                className="hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-4">
                  <Checkbox
                    checked={selectedRecords?.includes(record?.id)}
                    onChange={(e) => onSelectRecord(record?.id, e?.target?.checked)}
                  />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                      <Image
                        src={record?.photo}
                        alt={record?.photoAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{record?.name}</div>
                      <div className="text-sm text-muted-foreground">{record?.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-foreground">
                  {record?.date}
                </td>
                <td className="px-4 py-4 text-sm text-foreground">
                  {record?.time}
                </td>
                <td className="px-4 py-4">
                  {editingRecord === record?.id ? (
                    <div className="flex items-center space-x-2">
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e?.target?.value)}
                        className="px-2 py-1 text-xs border border-border rounded-md bg-background"
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="late">Late</option>
                      </select>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => handleSaveEdit(record?.id)}
                        iconName="Check"
                        className="text-success hover:text-success"
                      />
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={handleCancelEdit}
                        iconName="X"
                        className="text-error hover:text-error"
                      />
                    </div>
                  ) : (
                    getStatusBadge(record?.status, record?.confidence)
                  )}
                </td>
                <td className="px-4 py-4">
                  <div className={`text-sm font-medium ${getConfidenceColor(record?.confidence)}`}>
                    {record?.confidence}%
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-foreground">
                  {record?.session}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(record)}
                      disabled={editingRecord === record?.id}
                      iconName="Edit2"
                      className="text-muted-foreground hover:text-foreground"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card Layout */}
      <div className="lg:hidden space-y-4 p-4">
        {records?.map((record) => (
          <div key={record?.id} className="bg-background rounded-lg border border-border p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  checked={selectedRecords?.includes(record?.id)}
                  onChange={(e) => onSelectRecord(record?.id, e?.target?.checked)}
                />
                <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                  <Image
                    src={record?.photo}
                    alt={record?.photoAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-medium text-foreground">{record?.name}</div>
                  <div className="text-sm text-muted-foreground">{record?.id}</div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleEdit(record)}
                iconName="Edit2"
                className="text-muted-foreground hover:text-foreground"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Date:</span>
                <div className="font-medium text-foreground">{record?.date}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Time:</span>
                <div className="font-medium text-foreground">{record?.time}</div>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <div className="mt-1">
                  {editingRecord === record?.id ? (
                    <div className="flex items-center space-x-2">
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e?.target?.value)}
                        className="px-2 py-1 text-xs border border-border rounded-md bg-background"
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="late">Late</option>
                      </select>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => handleSaveEdit(record?.id)}
                        iconName="Check"
                        className="text-success hover:text-success"
                      />
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={handleCancelEdit}
                        iconName="X"
                        className="text-error hover:text-error"
                      />
                    </div>
                  ) : (
                    getStatusBadge(record?.status, record?.confidence)
                  )}
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Confidence:</span>
                <div className={`font-medium ${getConfidenceColor(record?.confidence)}`}>
                  {record?.confidence}%
                </div>
              </div>
              <div className="col-span-2">
                <span className="text-muted-foreground">Session:</span>
                <div className="font-medium text-foreground">{record?.session}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttendanceTable;