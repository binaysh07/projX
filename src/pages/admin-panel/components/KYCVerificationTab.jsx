import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const KYCVerificationTab = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDocument, setSelectedDocument] = useState(null);

  const kycSubmissions = [
    {
      id: 'KYC-001',
      user: {
        name: 'Rajesh Sharma',
        email: 'rajesh.sharma@example.com',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        joinedDate: '2025-01-20'
      },
      documents: [
        {
          type: 'citizenship',
          url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
          uploadedAt: '2025-01-24 10:30:00',
          ocrData: {
            name: 'Rajesh Sharma',
            citizenshipNumber: '12-34-56-78901',
            issueDate: '2020-05-15',
            district: 'Kathmandu'
          }
        },
        {
          type: 'photo',
          url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=face',
          uploadedAt: '2025-01-24 10:32:00'
        }
      ],
      status: 'pending',
      submittedAt: '2025-01-24 10:30:00',
      reviewNotes: '',
      riskScore: 15
    },
    {
      id: 'KYC-002',
      user: {
        name: 'Priya Patel',
        email: 'priya.patel@example.com',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        joinedDate: '2025-01-18'
      },
      documents: [
        {
          type: 'passport',
          url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
          uploadedAt: '2025-01-23 14:20:00',
          ocrData: {
            name: 'Priya Patel',
            passportNumber: 'N1234567',
            issueDate: '2022-03-10',
            expiryDate: '2032-03-09'
          }
        },
        {
          type: 'photo',
          url: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop&crop=face',
          uploadedAt: '2025-01-23 14:22:00'
        }
      ],
      status: 'approved',
      submittedAt: '2025-01-23 14:20:00',
      reviewNotes: 'All documents verified successfully',
      riskScore: 5,
      approvedAt: '2025-01-24 09:15:00',
      approvedBy: 'Admin User'
    },
    {
      id: 'KYC-003',
      user: {
        name: 'Michael Johnson',
        email: 'michael.johnson@example.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        joinedDate: '2025-01-15'
      },
      documents: [
        {
          type: 'license',
          url: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=400&h=300&fit=crop',
          uploadedAt: '2025-01-22 16:45:00',
          ocrData: {
            name: 'Michael Johnson',
            licenseNumber: 'DL123456789',
            issueDate: '2023-08-20',
            expiryDate: '2028-08-19'
          }
        }
      ],
      status: 'rejected',
      submittedAt: '2025-01-22 16:45:00',
      reviewNotes: 'Document quality insufficient, please resubmit',
      riskScore: 45,
      rejectedAt: '2025-01-23 11:30:00',
      rejectedBy: 'Admin User'
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-warning/10 text-warning border-warning/20', icon: 'Clock' },
      approved: { color: 'bg-success/10 text-success border-success/20', icon: 'CheckCircle' },
      rejected: { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: 'XCircle' }
    };

    let config = statusConfig?.[status] || statusConfig?.pending;
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const getRiskBadge = (score) => {
    let config;
    if (score <= 20) {
      config = { color: 'bg-success/10 text-success border-success/20', label: 'Low Risk' };
    } else if (score <= 50) {
      config = { color: 'bg-warning/10 text-warning border-warning/20', label: 'Medium Risk' };
    } else {
      config = { color: 'bg-destructive/10 text-destructive border-destructive/20', label: 'High Risk' };
    }
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        <Icon name="Shield" size={12} />
        <span>{config?.label} ({score})</span>
      </span>
    );
  };

  const getDocumentIcon = (type) => {
    const icons = {
      citizenship: 'FileText',
      passport: 'FileText',
      license: 'FileText',
      photo: 'Camera'
    };
    return icons?.[type] || 'FileText';
  };

  const filteredSubmissions = kycSubmissions?.filter(submission => {
    const matchesSearch = submission?.user?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         submission?.user?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         submission?.id?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesStatus = statusFilter === 'all' || submission?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (submissionId) => {
    console.log('Approve KYC:', submissionId);
  };

  const handleReject = (submissionId) => {
    console.log('Reject KYC:', submissionId);
  };

  const handleViewDocument = (document) => {
    setSelectedDocument(document);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">KYC Verification</h2>
          <p className="text-sm text-muted-foreground">Review and verify user identity documents</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export Report
          </Button>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by name, email, or KYC ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            placeholder="Filter by status"
          />
        </div>
      </div>
      {/* KYC Submissions */}
      <div className="space-y-4">
        {filteredSubmissions?.map((submission) => (
          <div key={submission?.id} className="bg-card border border-border rounded-lg p-6">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6">
              {/* User Info */}
              <div className="flex items-center space-x-4 lg:w-1/3">
                <Image
                  src={submission?.user?.avatar}
                  alt={submission?.user?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-foreground">{submission?.user?.name}</div>
                  <div className="text-sm text-muted-foreground truncate">{submission?.user?.email}</div>
                  <div className="text-xs text-muted-foreground">
                    Joined {formatDate(submission?.user?.joinedDate)}
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="flex-1">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-foreground">Documents</h4>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(submission?.status)}
                      {getRiskBadge(submission?.riskScore)}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {submission?.documents?.map((document, index) => (
                      <div key={index} className="border border-border rounded-lg p-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-16 h-12 bg-muted rounded overflow-hidden">
                            <Image
                              src={document?.url}
                              alt={`${document?.type} document`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <Icon name={getDocumentIcon(document?.type)} size={14} />
                              <span className="text-sm font-medium text-foreground capitalize">
                                {document?.type}
                              </span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatDate(document?.uploadedAt)}
                            </div>
                            {document?.ocrData && (
                              <div className="text-xs text-muted-foreground mt-1">
                                {document?.ocrData?.name}
                              </div>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="Eye"
                            onClick={() => handleViewDocument(document)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* OCR Data */}
                  {submission?.documents?.some(doc => doc?.ocrData) && (
                    <div className="bg-muted/30 rounded-lg p-3">
                      <h5 className="text-xs font-medium text-foreground mb-2">Extracted Information</h5>
                      {submission?.documents?.map((document, index) => 
                        document?.ocrData && (
                          <div key={index} className="text-xs text-muted-foreground space-y-1">
                            {Object.entries(document?.ocrData)?.map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <span className="capitalize">{key?.replace(/([A-Z])/g, ' $1')?.trim()}:</span>
                                <span className="font-medium">{value}</span>
                              </div>
                            ))}
                          </div>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="lg:w-48 space-y-3">
                <div className="text-xs text-muted-foreground">
                  Submitted: {formatDate(submission?.submittedAt)}
                </div>
                
                {submission?.status === 'pending' && (
                  <div className="space-y-2">
                    <Button
                      variant="default"
                      size="sm"
                      fullWidth
                      iconName="Check"
                      iconPosition="left"
                      onClick={() => handleApprove(submission?.id)}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      fullWidth
                      iconName="X"
                      iconPosition="left"
                      onClick={() => handleReject(submission?.id)}
                    >
                      Reject
                    </Button>
                  </div>
                )}

                {submission?.reviewNotes && (
                  <div className="bg-muted/30 rounded p-2">
                    <div className="text-xs font-medium text-foreground mb-1">Review Notes</div>
                    <div className="text-xs text-muted-foreground">{submission?.reviewNotes}</div>
                  </div>
                )}

                {submission?.approvedAt && (
                  <div className="text-xs text-success">
                    Approved on {formatDate(submission?.approvedAt)}
                    <br />by {submission?.approvedBy}
                  </div>
                )}

                {submission?.rejectedAt && (
                  <div className="text-xs text-destructive">
                    Rejected on {formatDate(submission?.rejectedAt)}
                    <br />by {submission?.rejectedBy}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Document Viewer Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-lg shadow-modal max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground capitalize">
                {selectedDocument?.type} Document
              </h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setSelectedDocument(null)}
              />
            </div>
            <div className="p-4">
              <div className="mb-4">
                <Image
                  src={selectedDocument?.url}
                  alt={`${selectedDocument?.type} document`}
                  className="w-full h-auto max-h-96 object-contain rounded-lg"
                />
              </div>
              {selectedDocument?.ocrData && (
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-foreground mb-3">Extracted Information</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {Object.entries(selectedDocument?.ocrData)?.map(([key, value]) => (
                      <div key={key}>
                        <div className="text-muted-foreground capitalize">
                          {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                        </div>
                        <div className="font-medium text-foreground">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KYCVerificationTab;