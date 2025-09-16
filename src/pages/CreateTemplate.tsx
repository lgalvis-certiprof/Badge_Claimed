import { useState, useRef } from 'react';
import { Layout } from '@/components/Layout';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ImageIcon, Upload, X, CheckCircle, AlertCircle, ArrowLeft, Edit, ChevronDown, ChevronRight, Info, Plus, Target, Zap, Award, Pencil, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface StandardItem {
  id: string;
  name: string;
  description: string;
  urlToStandard: string;
}

interface CriteriaItem {
  id: string;
  type: string;
  description: string;
  urlToActivity: string;
}

interface FormErrors {
  name?: string;
  description?: string;
  learnMore?: string;
  image?: string;
}

export default function CreateTemplate() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    recipientType: 'User',
    name: '',
    description: '',
    learnMore: 'https://',
    linkedinCompanyId: ''
  });
  
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEarnBadgeOpen, setIsEarnBadgeOpen] = useState(false);
  const [isAttributesOpen, setIsAttributesOpen] = useState(false);
  const [isCriteriaOpen, setIsCriteriaOpen] = useState(false);
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);
  const [isStandardsOpen, setIsStandardsOpen] = useState(false);
  const [earnBadgeSettings, setEarnBadgeSettings] = useState({
    displayButton: 'Yes',
    buttonLink: 'https://'
  });
  const [attributes, setAttributes] = useState({
    type: '',
    level: '',
    time: '',
    cost: ''
  });
  const [criteria, setCriteria] = useState<CriteriaItem[]>([
    {
      id: '1',
      type: '',
      description: '',
      urlToActivity: 'https://'
    }
  ]);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [standards, setStandards] = useState<StandardItem[]>([]);
  const [isStandardModalOpen, setIsStandardModalOpen] = useState(false);
  const [editingStandardId, setEditingStandardId] = useState<string | null>(null);
  const [standardForm, setStandardForm] = useState({
    name: '',
    description: '',
    urlToStandard: 'https://'
  });

  const handleCriteriaChange = (id: string, field: keyof CriteriaItem, value: string) => {
    setCriteria(prev => 
      prev.map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addCriteria = () => {
    const newId = (criteria.length + 1).toString();
    setCriteria(prev => [...prev, {
      id: newId,
      type: '',
      description: '',
      urlToActivity: 'https://'
    }]);
  };

  const removeCriteria = (id: string) => {
    if (criteria.length > 1) {
      setCriteria(prev => prev.filter(item => item.id !== id));
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills(prev => [...prev, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(prev => prev.filter(skill => skill !== skillToRemove));
  };

  const handleSkillKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  const handleStandardFormChange = (field: string, value: string) => {
    setStandardForm(prev => ({ ...prev, [field]: value }));
  };

  const openStandardModal = (standard?: StandardItem) => {
    if (standard) {
      setEditingStandardId(standard.id);
      setStandardForm({
        name: standard.name,
        description: standard.description,
        urlToStandard: standard.urlToStandard
      });
    } else {
      setEditingStandardId(null);
      setStandardForm({
        name: '',
        description: '',
        urlToStandard: 'https://'
      });
    }
    setIsStandardModalOpen(true);
  };

  const closeStandardModal = () => {
    setIsStandardModalOpen(false);
    setEditingStandardId(null);
    setStandardForm({
      name: '',
      description: '',
      urlToStandard: 'https://'
    });
  };

  const saveStandard = () => {
    if (!standardForm.name.trim() || !standardForm.description.trim()) {
      return;
    }

    if (editingStandardId) {
      // Edit existing standard
      setStandards(prev => 
        prev.map(standard => 
          standard.id === editingStandardId 
            ? { ...standard, ...standardForm }
            : standard
        )
      );
    } else {
      // Add new standard
      const newStandard: StandardItem = {
        id: Date.now().toString(),
        ...standardForm
      };
      setStandards(prev => [...prev, newStandard]);
    }

    closeStandardModal();
  };

  const removeStandard = (id: string) => {
    setStandards(prev => prev.filter(standard => standard.id !== id));
  };

  const handleAttributeChange = (field: string, value: string) => {
    setAttributes(prev => ({ ...prev, [field]: value }));
  };

  const handleEarnBadgeChange = (field: string, value: string) => {
    setEarnBadgeSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.learnMore.trim() || formData.learnMore === 'https://') {
      newErrors.learnMore = 'Learn more URL is required';
    }

    if (!selectedImage) {
      newErrors.image = 'Badge image is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const hasRequiredFieldErrors = () => {
    return !formData.name.trim() || !formData.description.trim() || (!formData.learnMore.trim() || formData.learnMore === 'https://');
  };

  const hasCriteriaRequiredFieldErrors = () => {
    return criteria.some(criteriaItem => 
      !criteriaItem.type.trim() || !criteriaItem.description.trim()
    );
  };

  const hasSkillsRequiredFieldErrors = () => {
    return skills.length < 3;
  };

  const hasStandardsRequiredFieldErrors = () => {
    return standards.length === 0;
  };

  const handleImageSelect = (file: File) => {
    if (file.type !== 'image/png') {
      toast({
        title: "Invalid file type",
        description: "Please select a PNG image file.",
        variant: "destructive"
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      toast({
        title: "File too large",
        description: "Please select an image smaller than 10MB.",
        variant: "destructive"
      });
      return;
    }

    setSelectedImage(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
    
    // Clear image error
    if (errors.image) {
      setErrors(prev => ({ ...prev, image: undefined }));
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageSelect(e.target.files[0]);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePublish = async () => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast({
        title: "Template published!",
        description: "Your badge template has been published successfully.",
      });
      navigate('/badges');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to publish template. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAsDraft = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Draft saved!",
        description: "Your template has been saved as draft.",
      });
      navigate('/badges');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save draft. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/badges')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.createTemplate.backToBadges}
          </Button>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t.createTemplate.title}</h1>
            <p className="text-muted-foreground mt-1">{t.createTemplate.createTemplateSubtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-sm">
              {selectedImage ? 'Ready to publish' : 'Draft'}
            </Badge>
            <Button 
              onClick={handleSaveAsDraft}
              disabled={isSubmitting}
              variant="outline" 
              className="flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              {t.createTemplate.saveAsDraft}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Left Column - Image Upload */}
          <div className="xl:col-span-1 space-y-6">
            <Card className="overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  {t.createTemplate.badgeImage}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3">
                <div className="flex gap-3">
                  {/* Upload Area - 80% */}
                  <div className="flex-[0.8]">
                    {!imagePreview ? (
                      <div
                        className={cn(
                          "border-2 border-dashed rounded-lg p-5 text-center transition-all duration-200 cursor-pointer hover:border-primary/50 hover:bg-primary/5 min-h-[120px] flex items-center justify-center",
                          dragActive && "border-primary bg-primary/10",
                          errors.image && "border-destructive bg-destructive/5"
                        )}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <div className="flex flex-col items-center space-y-2">
                          <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                            <Upload className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {dragActive ? t.createTemplate.dropHere : t.createTemplate.upload}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {t.createTemplate.clickOrDrag}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative group">
                        <div className="aspect-square rounded-lg overflow-hidden bg-muted max-w-[120px]">
                          <img 
                            src={imagePreview} 
                            alt="Badge preview" 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0"
                          onClick={removeImage}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                    
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png"
                      onChange={handleFileInput}
                      className="hidden"
                    />

                    {errors.image && (
                      <p className="text-xs text-destructive flex items-center gap-1 mt-2">
                        <AlertCircle className="w-3 h-3" />
                        {errors.image}
                      </p>
                    )}
                  </div>

                  {/* Requirements - 20% */}
                  <div className="flex-[0.2]">
                    <div className="text-xs text-muted-foreground bg-muted/30 p-2 rounded-md h-full min-h-[120px] flex items-start">
                      <div className="flex items-start gap-1">
                        <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium mb-1 text-xs">{t.createTemplate.requirements}</p>
                          <ul className="space-y-0.5 text-xs leading-tight">
                            <li>{t.createTemplate.pngFormat}</li>
                            <li>{t.createTemplate.squareAspect}</li>
                            <li>{t.createTemplate.sizeRange}</li>
                            <li>{t.createTemplate.maxSize}</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Form */}
          <div className="xl:col-span-3 space-y-6">
            {/* Template Details Collapsible Panel */}
            <Card>
              <CardHeader 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsDetailsOpen(!isDetailsOpen)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    {hasRequiredFieldErrors() ? (
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-success" />
                    )}
                    {t.createTemplate.templateDetails}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {hasRequiredFieldErrors() && (
                      <span className="text-xs text-red-600 font-medium">
                        {t.createTemplate.requiredFieldsMissing}
                      </span>
                    )}
                    {isDetailsOpen ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {isDetailsOpen && (
                <CardContent className="space-y-6 animate-fade-in">
                  {/* Recipient Type */}
                  <div className="space-y-2">
                    <Label htmlFor="recipientType" className="text-sm font-medium">
                      {t.createTemplate.recipientType}
                    </Label>
                    <Select value={formData.recipientType} onValueChange={(value) => handleInputChange('recipientType', value)}>
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white border shadow-lg z-50">
                        <SelectItem value="User">{t.createTemplate.individual}</SelectItem>
                        <SelectItem value="Organization">{t.createTemplate.organization}</SelectItem>
                        <SelectItem value="Team">{t.createTemplate.team}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">
                      {t.createTemplate.name}
                      <span className="text-destructive ml-1">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder={t.createTemplate.namePlaceholder}
                      className={cn("h-11", errors.name && "border-destructive focus-visible:ring-destructive")}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-medium">
                      {t.createTemplate.description}
                      <span className="text-destructive ml-1">*</span>
                    </Label>
                    <div className="relative">
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder={t.createTemplate.descriptionPlaceholder}
                        className={cn(
                          "min-h-[120px] resize-none pr-20",
                          errors.description && "border-destructive focus-visible:ring-destructive"
                        )}
                        maxLength={500}
                      />
                      <div className={cn(
                        "absolute bottom-3 right-3 text-xs",
                        formData.description.length > 450 ? "text-destructive" : "text-muted-foreground"
                      )}>
                        {formData.description.length}/500
                      </div>
                    </div>
                    {errors.description && (
                      <p className="text-sm text-destructive flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.description}
                      </p>
                    )}
                  </div>

                  {/* Learn More */}
                  <div className="space-y-2">
                    <Label htmlFor="learnMore" className="text-sm font-medium">
                      {t.createTemplate.learnMore}
                      <span className="text-destructive ml-1">*</span>
                    </Label>
                    <Input
                      id="learnMore"
                      type="url"
                      value={formData.learnMore}
                      onChange={(e) => handleInputChange('learnMore', e.target.value)}
                      placeholder="https://example.com/badge-info"
                      className={cn("h-11", errors.learnMore && "border-destructive focus-visible:ring-destructive")}
                    />
                    {errors.learnMore && (
                      <p className="text-sm text-destructive flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.learnMore}
                      </p>
                    )}
                  </div>

                  {/* LinkedIn Company ID */}
                  <div className="space-y-2">
                    <Label htmlFor="linkedinCompanyId" className="text-sm font-medium">
                      {t.createTemplate.linkedinCompanyId}
                      <span className="text-muted-foreground ml-1">{t.createTemplate.optional}</span>
                    </Label>
                    <Input
                      id="linkedinCompanyId"
                      value={formData.linkedinCompanyId}
                      onChange={(e) => handleInputChange('linkedinCompanyId', e.target.value)}
                      placeholder={t.createTemplate.linkedinPlaceholder}
                      className="h-11"
                    />
                    <p className="text-xs text-muted-foreground">
                      {t.createTemplate.linkedinHelperText}
                    </p>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Earn This Badge Section */}
            <Card>
              <CardHeader 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsEarnBadgeOpen(!isEarnBadgeOpen)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    {t.createTemplate.earnThisBadge}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {isEarnBadgeOpen ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {isEarnBadgeOpen && (
                <CardContent className="space-y-6 animate-fade-in">
                  <p className="text-muted-foreground text-sm">
                    {t.createTemplate.earnBadgeDescription}
                  </p>

                  {/* Display Button Option */}
                  <div className="space-y-2">
                    <Label htmlFor="displayButton" className="text-sm font-medium">
                      {t.createTemplate.displayEarnButton}
                    </Label>
                    <Select 
                      value={earnBadgeSettings.displayButton} 
                      onValueChange={(value) => handleEarnBadgeChange('displayButton', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white border shadow-lg z-50">
                        <SelectItem value="Yes">{t.createTemplate.yes}</SelectItem>
                        <SelectItem value="No">{t.createTemplate.no}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Button Link */}
                  {earnBadgeSettings.displayButton === 'Yes' && (
                    <div className="space-y-2">
                      <Label htmlFor="buttonLink" className="text-sm font-medium">
                        {t.createTemplate.buttonLink}
                      </Label>
                      <Input
                        id="buttonLink"
                        type="url"
                        value={earnBadgeSettings.buttonLink}
                        onChange={(e) => handleEarnBadgeChange('buttonLink', e.target.value)}
                        placeholder="https://example.com/earn-badge"
                        className="h-11"
                      />
                      <p className="text-xs text-muted-foreground">
                        {t.createTemplate.earnBadgeUrlHelperText}
                      </p>
                    </div>
                  )}

                  {earnBadgeSettings.displayButton === 'No' && (
                    <div className="p-4 bg-muted/20 border border-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        {t.createTemplate.earnBadgeNoButtonNote}
                      </p>
                    </div>
                  )}
                </CardContent>
              )}
            </Card>

            {/* Attributes Section */}
            <Card>
              <CardHeader 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsAttributesOpen(!isAttributesOpen)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    {t.createTemplate.attributes}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {isAttributesOpen ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {isAttributesOpen && (
                <CardContent className="space-y-6 animate-fade-in">
                  <p className="text-muted-foreground text-sm">
                    {t.createTemplate.attributesDescription}
                  </p>

                  {/* Type */}
                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-sm font-medium">
                      {t.createTemplate.type}
                    </Label>
                    <Select 
                      value={attributes.type} 
                      onValueChange={(value) => handleAttributeChange('type', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder={t.createTemplate.selectOne} />
                      </SelectTrigger>
                      <SelectContent className="bg-white border shadow-lg z-50">
                        <SelectItem value="certification">Certification</SelectItem>
                        <SelectItem value="skill">Skill</SelectItem>
                        <SelectItem value="achievement">Achievement</SelectItem>
                        <SelectItem value="course">Course Completion</SelectItem>
                        <SelectItem value="training">Training</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Level */}
                  <div className="space-y-2">
                    <Label htmlFor="level" className="text-sm font-medium">
                      {t.createTemplate.level}
                    </Label>
                    <Select 
                      value={attributes.level} 
                      onValueChange={(value) => handleAttributeChange('level', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder={t.createTemplate.selectOne} />
                      </SelectTrigger>
                      <SelectContent className="bg-white border shadow-lg z-50">
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                        <SelectItem value="expert">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <Label htmlFor="time" className="text-sm font-medium">
                      {t.createTemplate.time}
                    </Label>
                    <Select 
                      value={attributes.time} 
                      onValueChange={(value) => handleAttributeChange('time', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder={t.createTemplate.selectOne} />
                      </SelectTrigger>
                      <SelectContent className="bg-white border shadow-lg z-50">
                        <SelectItem value="1-2-hours">1-2 hours</SelectItem>
                        <SelectItem value="3-5-hours">3-5 hours</SelectItem>
                        <SelectItem value="6-10-hours">6-10 hours</SelectItem>
                        <SelectItem value="1-week">1 week</SelectItem>
                        <SelectItem value="2-4-weeks">2-4 weeks</SelectItem>
                        <SelectItem value="1-3-months">1-3 months</SelectItem>
                        <SelectItem value="3-6-months">3-6 months</SelectItem>
                        <SelectItem value="6-months-plus">6+ months</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Cost */}
                  <div className="space-y-2">
                    <Label htmlFor="cost" className="text-sm font-medium">
                      {t.createTemplate.cost}
                    </Label>
                    <Select 
                      value={attributes.cost} 
                      onValueChange={(value) => handleAttributeChange('cost', value)}
                    >
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder={t.createTemplate.selectOne} />
                      </SelectTrigger>
                      <SelectContent className="bg-white border shadow-lg z-50">
                        <SelectItem value="free">Free</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="subscription">Subscription</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Criteria Section */}
            <Card>
              <CardHeader 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsCriteriaOpen(!isCriteriaOpen)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    {hasCriteriaRequiredFieldErrors() ? (
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-success" />
                    )}
                    {t.createTemplate.criteria}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {hasCriteriaRequiredFieldErrors() && (
                      <span className="text-xs text-red-600 font-medium">
                        {t.createTemplate.requiredFieldsMissing}
                      </span>
                    )}
                    {isCriteriaOpen ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {isCriteriaOpen && (
                <CardContent className="space-y-6 animate-fade-in">
                  {criteria.map((criteriaItem, index) => (
                    <div key={criteriaItem.id} className="p-4 border border-muted rounded-lg space-y-4">
                      {/* Criteria Type */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">
                          {t.createTemplate.criteriaType}
                          <span className="text-destructive ml-1">*</span>
                        </Label>
                        <Select 
                          value={criteriaItem.type} 
                          onValueChange={(value) => handleCriteriaChange(criteriaItem.id, 'type', value)}
                        >
                          <SelectTrigger className="h-11">
                            <SelectValue placeholder={t.createTemplate.selectOne} />
                          </SelectTrigger>
                          <SelectContent className="bg-white border shadow-lg z-50">
                            <SelectItem value="course-completion">Course Completion</SelectItem>
                            <SelectItem value="assessment">Assessment</SelectItem>
                            <SelectItem value="project">Project Submission</SelectItem>
                            <SelectItem value="participation">Event Participation</SelectItem>
                            <SelectItem value="skill-demonstration">Skill Demonstration</SelectItem>
                            <SelectItem value="portfolio">Portfolio Review</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Description */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">
                          {t.createTemplate.description}
                          <span className="text-destructive ml-1">*</span>
                        </Label>
                        <div className="relative">
                          <Textarea
                            value={criteriaItem.description}
                            onChange={(e) => handleCriteriaChange(criteriaItem.id, 'description', e.target.value)}
                            placeholder={`${t.createTemplate.description} (0 / 500 ${t.createTemplate.charactersCount})`}
                            className="min-h-[100px] resize-none pr-20"
                            maxLength={500}
                          />
                          <div className={cn(
                            "absolute bottom-3 right-3 text-xs",
                            criteriaItem.description.length > 450 ? "text-destructive" : "text-muted-foreground"
                          )}>
                            {criteriaItem.description.length} / 500 {t.createTemplate.charactersCount}
                          </div>
                        </div>
                      </div>

                      {/* URL to Activity */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">
                          {t.createTemplate.urlToActivity}
                        </Label>
                        <Input
                          type="url"
                          value={criteriaItem.urlToActivity}
                          onChange={(e) => handleCriteriaChange(criteriaItem.id, 'urlToActivity', e.target.value)}
                          placeholder="https://"
                          className="h-11"
                        />
                      </div>

                      {/* Remove Criteria Button */}
                      {criteria.length > 1 && (
                        <div className="flex justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeCriteria(criteriaItem.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <X className="w-4 h-4 mr-1" />
                            Remove
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Add Criteria Button */}
                  <div className="flex justify-end">
                    <Button
                      variant="outline"
                      onClick={addCriteria}
                      className="text-primary hover:text-primary hover:bg-primary/10"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      {t.createTemplate.addCriteria}
                    </Button>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Skills Section */}
            <Card>
              <CardHeader 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsSkillsOpen(!isSkillsOpen)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    {hasSkillsRequiredFieldErrors() ? (
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-success" />
                    )}
                    {t.createTemplate.skills}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {hasSkillsRequiredFieldErrors() && (
                      <span className="text-xs text-red-600 font-medium">
                        {t.createTemplate.requiredFieldsMissing}
                      </span>
                    )}
                    {isSkillsOpen ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {isSkillsOpen && (
                <CardContent className="space-y-4 animate-fade-in">
                  <div className="p-4 border border-muted rounded-lg space-y-4">
                    {/* Add Skill Input */}
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">
                        {t.createTemplate.addSkill}
                        <span className="text-destructive ml-1">*</span>
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={handleSkillKeyPress}
                          placeholder={t.createTemplate.enterSkillName}
                          className="flex-1 h-11"
                        />
                        <Button
                          onClick={addSkill}
                          disabled={!newSkill.trim() || skills.includes(newSkill.trim())}
                          className="px-6"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          {t.createTemplate.addButton}
                        </Button>
                      </div>
                    </div>

                    {/* Skills List */}
                    {skills.length > 0 && (
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">{t.createTemplate.addedSkills}</Label>
                        <div className="flex flex-wrap gap-2">
                          {skills.map((skill, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                            >
                              <Zap className="w-3 h-3" />
                              <span>{skill}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeSkill(skill)}
                                className="h-auto p-0.5 ml-1 hover:bg-destructive/20 hover:text-destructive"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Minimum Skills Message */}
                    {skills.length < 3 && (
                      <div className="text-sm text-muted-foreground">
                        {t.createTemplate.minimumSkillsMessage.replace('{count}', (3 - skills.length).toString())}
                      </div>
                    )}

                    {/* Success Message */}
                    {skills.length >= 3 && (
                      <div className="flex items-center gap-2 text-success text-sm">
                        <CheckCircle className="w-4 h-4" />
                        <span>{t.createTemplate.skillRequirementsMet.replace('{count}', skills.length.toString())}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Standards Section */}
            <Card>
              <CardHeader 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsStandardsOpen(!isStandardsOpen)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-success" />
                    {t.createTemplate.standards}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    {isStandardsOpen ? (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {isStandardsOpen && (
                <CardContent className="space-y-4 animate-fade-in">
                  <div className="p-6 border border-muted rounded-lg">
                    {standards.length === 0 ? (
                      <div className="flex justify-center py-6">
                        <Button
                          onClick={() => openStandardModal()}
                          variant="outline"
                          className="flex items-center gap-2 text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                        >
                          <Plus className="w-4 h-4" />
                          {t.createTemplate.addStandard}
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex justify-center">
                          <Button
                            onClick={() => openStandardModal()}
                            variant="outline"
                            className="flex items-center gap-2 text-primary border-primary hover:bg-primary hover:text-primary-foreground"
                          >
                            <Plus className="w-4 h-4" />
                            {t.createTemplate.addStandard}
                          </Button>
                        </div>
                        
                        <div className="space-y-3">
                          {standards.map((standard) => (
                            <div
                              key={standard.id}
                              className="p-4 border border-muted rounded-lg bg-background"
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <h5 className="font-medium text-foreground text-sm mb-1">
                                    {standard.name}
                                  </h5>
                                  <p className="text-sm text-muted-foreground">
                                    {standard.description}
                                  </p>
                                </div>
                                <div className="flex items-center gap-1 ml-4">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => openStandardModal(standard)}
                                    className="h-8 w-8 p-0 text-primary hover:text-primary/80"
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm" 
                                    onClick={() => removeStandard(standard.id)}
                                    className="h-8 w-8 p-0 text-destructive hover:text-destructive/80"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Standards Modal */}
            <Dialog open={isStandardModalOpen} onOpenChange={setIsStandardModalOpen}>
              <DialogContent className="sm:max-w-lg bg-white text-foreground">
                <DialogHeader>
                  <DialogTitle className="text-xl font-semibold text-foreground">
                    {editingStandardId ? 'Edit Standard' : t.createTemplate.addNewStandard}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6 py-4">
                  {/* Standard Name */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground">
                      {t.createTemplate.standardName}
                      <span className="text-destructive ml-1">*</span>
                    </Label>
                    <Input
                      value={standardForm.name}
                      onChange={(e) => handleStandardFormChange('name', e.target.value)}
                      className="h-11 border-muted-foreground/30"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-medium text-foreground">
                        {t.createTemplate.description}
                        <span className="text-destructive ml-1">*</span>
                      </Label>
                      <span className={cn(
                        "text-sm",
                        standardForm.description.length > 300 ? "text-destructive" : "text-muted-foreground"
                      )}>
                        {standardForm.description.length} / 350 characters
                      </span>
                    </div>
                    <Textarea
                      value={standardForm.description}
                      onChange={(e) => handleStandardFormChange('description', e.target.value)}
                      placeholder={`${t.createTemplate.description} (0 / 350 characters)`}
                      className="min-h-[120px] resize-none border-muted-foreground/30"
                      maxLength={350}
                    />
                  </div>

                  {/* URL to Standard */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground">
                      {t.createTemplate.urlToStandard}
                    </Label>
                    <Input
                      type="url"
                      value={standardForm.urlToStandard}
                      onChange={(e) => handleStandardFormChange('urlToStandard', e.target.value)}
                      placeholder="https://"
                      className="h-11 border-muted-foreground/30"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end gap-3 pt-4 border-t">
                    <Button
                      variant="outline"
                      onClick={closeStandardModal}
                      className="px-6"
                    >
                      {t.createTemplate.cancel}
                    </Button>
                    <Button
                      onClick={saveStandard}
                      disabled={!standardForm.name.trim() || !standardForm.description.trim()}
                      className="flex items-center gap-2 px-6 bg-primary hover:bg-primary/90"
                    >
                      {editingStandardId ? 'Update Standard' : `${t.createTemplate.addStandard} +`}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Bottom Action Buttons */}
          <div className="xl:col-span-4">
            <div className="flex justify-center gap-4 pt-6 border-t">
              <Button 
                onClick={handlePublish}
                disabled={isSubmitting}
                className="px-8 h-12 text-base font-medium bg-[#063664] hover:bg-[#063664]/90 text-white"
                size="lg"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Publishing...
                  </div>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    {t.createTemplate.publishTemplate}
                  </>
                )}
              </Button>
              
              <Button 
                onClick={() => navigate('/badges')}
                variant="outline" 
                className="px-8 h-12 text-muted-foreground hover:text-foreground border-muted-foreground/30 hover:border-foreground"
                size="lg"
              >
                {t.createTemplate.cancel}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}