export interface Translations {
  appTitle: string;
  login: {
    title: string;
    email: string;
    password: string;
    remember: string;
    submit: string;
    register: string;
    forgotPassword: string;
    errors: {
      invalid: string;
      required: string;
      email: string;
      passLen: string;
    };
  };
  register: {
    title: string;
    firstName: string;
    lastName: string;
    country: string;
    email: string;
    password: string;
    submit: string;
    login: string;
    success: string;
    exists: string;
    hero: {
      title: string;
      description: string;
      benefits: string[];
    };
    updates: string;
    terms: string;
  };
    navbar: {
      dashboard: string;
      badges: string;
      earners: string;
      createTemplate: string;
      issue: string;
      profile: string;
      logout: string;
      mainMenu: string;
    };
  kpi: {
    issued: string;
    accepted: string;
    shared: string;
    pending: string;
  };
  earners: {
    title: string;
    search: string;
    allStatus: string;
    status: {
      pending: string;
      accepted: string;
      shared: string;
    };
    columns: {
      earner: string;
      badge: string;
      lastChanged: string;
      status: string;
    };
      export: string;
      rowsPerPage: string;
      previous: string;
      next: string;
      pageOf: string;
      showing: string;
    };
  createTemplate: {
    title: string;
    templateDetails: string;
    addImage: string;
    imageRequirements: string;
    publishTemplate: string;
    saveAsDraft: string;
    cancel: string;
    recipientType: string;
    name: string;
    description: string;
    learnMore: string;
    linkedinCompanyId: string;
    earnThisBadge: string;
    earnBadgeDescription: string;
    displayEarnButton: string;
    buttonLink: string;
    attributes: string;
    attributesDescription: string;
    type: string;
    level: string;
    time: string;
    cost: string;
    selectOne: string;
    criteria: string;
    criteriaType: string;
    urlToActivity: string;
    addCriteria: string;
    skills: string;
    addSkill: string;
    enterSkillName: string;
    addButton: string;
    addedSkills: string;
    minimumSkillsMessage: string;
    skillRequirementsMet: string;
    standards: string;
    addStandard: string;
    addNewStandard: string;
    standardName: string;
    urlToStandard: string;
    requiredFieldsMissing: string;
    createTemplateSubtitle: string;
    backToBadges: string;
    charactersCount: string;
    upload: string;
    clickOrDrag: string;
    dropHere: string;
    requirements: string;
    pngFormat: string;
    squareAspect: string;
    sizeRange: string;
    maxSize: string;
    namePlaceholder: string;
    descriptionPlaceholder: string;
    linkedinPlaceholder: string;
    linkedinHelperText: string;
    earnBadgeUrlHelperText: string;
    earnBadgeNoButtonNote: string;
    badgeImage: string;
    individual: string;
    organization: string;
    team: string;
    optional: string;
    yes: string;
    no: string;
  };
  badges: {
    description: string;
    searchPlaceholder: string;
    allStatus: string;
    published: string;
    draft: string;
    columns: {
      name: string;
      state: string;
      upload: string;
      issued: string;
      actions: string;
    };
    noResults: string;
    createButton: string;
  };
  dashboard: {
    description: string;
    loading: string;
    recentActivity: string;
    recentActivityDescription: string;
    quickActions: string;
    quickActionsDescription: string;
  };
  session: {
    expired: string;
  };
}

export const translations: Record<string, Translations> = {
  es: {
    appTitle: "Badge Claimed",
    login: {
      title: "Iniciar sesión",
      email: "Correo",
      password: "Contraseña",
      remember: "Recordarme",
      submit: "Ingresar",
      register: "¿No tienes cuenta? Registrar",
      forgotPassword: "¿Olvidé mi contraseña?",
      errors: {
        invalid: "Credenciales inválidas",
        required: "Campo requerido",
        email: "Correo no válido",
        passLen: "Mínimo 7 caracteres"
      }
    },
    register: {
      title: "Crear cuenta Badge Claimed",
      firstName: "Nombre",
      lastName: "Apellido",
      country: "País",
      email: "Correo",
      password: "Contraseña",
      submit: "Crear cuenta",
      login: "Ya tengo cuenta",
      success: "Usuario creado. Redirigiendo al login...",
      exists: "Este correo ya está registrado",
      hero: {
        title: "Avanza en tu carrera con Badge Claimed",
        description: "Únete a una comunidad global de profesionales, reclutadores y empleadores con Certiprof y:",
        benefits: [
          "Amplía tu experiencia con certificaciones reconocidas por la industria",
          "Haz visibles tus habilidades a los tomadores de decisiones en tu organización",
          "Obtén credenciales que pueden contar para créditos académicos",
          "Desbloquea nuevas oportunidades de crecimiento profesional"
        ]
      },
      updates: "Recibe actualizaciones exclusivas sobre nuevas certificaciones, blogs de la industria y desarrollo profesional de Badge Claimed.",
      terms: "Acepto los Términos de Servicio y la Política de Privacidad"
    },
    navbar: {
      dashboard: "Dashboard",
      badges: "Badges",
      earners: "Earners",
      createTemplate: "Crear plantilla",
      issue: "Emitir",
      profile: "Ver perfil",
      logout: "Cerrar sesión",
      mainMenu: "Menú principal"
    },
    kpi: {
      issued: "Credenciales emitidas",
      accepted: "Credenciales aceptadas",
      shared: "Credenciales compartidas",
      pending: "Credenciales pendientes"
    },
    earners: {
      title: "Portadores",
      search: "Buscar por nombre o credencial",
      allStatus: "Todos los estados",
      status: {
        pending: "Pendiente",
        accepted: "Aceptado", 
        shared: "Compartido"
      },
      columns: {
        earner: "Portador",
        badge: "Nombre de Credencial",
        lastChanged: "Último Cambio",
        status: "Estado de Credencial"
      },
      export: "Exportar CSV",
      rowsPerPage: "Filas por página:",
      previous: "Anterior",
      next: "Siguiente",
      pageOf: "Página {current} de {total}",
      showing: "{start}-{end} de {total}"
    },
    createTemplate: {
      title: "Crear Plantilla",
      templateDetails: "Detalles de la Plantilla",
      addImage: "Agregar una imagen",
      imageRequirements: "Las plantillas de insignias deben usar imágenes cuadradas en formato PNG, con dimensiones entre 600x600 y 2048x2048 píxeles.",
      publishTemplate: "Publicar Plantilla",
      saveAsDraft: "Guardar como borrador",
      cancel: "Cancelar",
      recipientType: "Tipo de destinatario",
      name: "Nombre",
      description: "Descripción",
      learnMore: "Aprender más",
      linkedinCompanyId: "ID de Empresa LinkedIn",
      earnThisBadge: "Obtener Esta Insignia",
      earnBadgeDescription: "Mostrar un botón en esta plantilla que conecte directamente a los usuarios de Badge Claimed con la oportunidad de obtener esta insignia.",
      displayEarnButton: "Mostrar botón 'Obtener Esta Insignia'",
      buttonLink: "Enlace del botón",
      attributes: "Atributos",
      attributesDescription: "Los atributos mejoran la capacidad de descubrimiento general de tu insignia, así como la probabilidad de que sea recomendada a los usuarios de Badge Claimed. Aprende más sobre los atributos aquí.",
      type: "Tipo",
      level: "Nivel",
      time: "Tiempo",
      cost: "Costo",
      selectOne: "Seleccionar uno",
      criteria: "Criterios",
      criteriaType: "Tipo de criterio",
      urlToActivity: "URL de la actividad",
      addCriteria: "Agregar criterio",
      skills: "Habilidades",
      addSkill: "Agregar una habilidad",
      enterSkillName: "Ingresa el nombre de la habilidad",
      addButton: "Agregar",
      addedSkills: "Habilidades agregadas:",
      minimumSkillsMessage: "Debes agregar al menos {count} habilidades más (mínimo 3).",
      skillRequirementsMet: "¡Requisitos mínimos de habilidades cumplidos! ({count}/3+)",
      standards: "Estándares",
      addStandard: "Agregar Estándar",
      addNewStandard: "Agregar Nuevo Estándar",
      standardName: "Nombre del estándar",
      urlToStandard: "URL del estándar",
      requiredFieldsMissing: "Faltan campos requeridos",
      createTemplateSubtitle: "Crea una nueva plantilla de insignia para tu organización",
      backToBadges: "Volver a Insignias",
      charactersCount: "caracteres",
      upload: "Subir",
      clickOrDrag: "Haz clic o arrastra",
      dropHere: "Suelta aquí",
      requirements: "Requisitos:",
      pngFormat: "• Formato PNG",
      squareAspect: "• Cuadrado (1:1)",
      sizeRange: "• 600-2048px",
      maxSize: "• Máx 10MB",
      namePlaceholder: "Ingresa el nombre de la credencial...",
      descriptionPlaceholder: "Describe lo que representa esta credencial y los criterios para obtenerla...",
      linkedinPlaceholder: "Ingresa el ID de la empresa de LinkedIn...",
      linkedinHelperText: "Esto ayuda a los destinatarios a agregar la credencial a su perfil de LinkedIn",
      earnBadgeUrlHelperText: "URL donde los usuarios serán redirigidos para obtener esta credencial",
      earnBadgeNoButtonNote: "💡 El botón \"Obtener Esta Credencial\" no se mostrará en tu plantilla",
      badgeImage: "Imagen de Credencial",
      individual: "Usuario Individual",
      organization: "Organización",
      team: "Equipo",
      optional: "(Opcional)",
      yes: "Sí",
      no: "No"
    },
    badges: {
      description: "Gestiona tus plantillas de credenciales y rastrea su uso",
      searchPlaceholder: "Buscar plantillas...",
      allStatus: "Todos los Estados",
      published: "Publicado",
      draft: "Borrador",
      columns: {
        name: "Nombre",
        state: "Estado",
        upload: "Subida",
        issued: "Emitidas",
        actions: "Acciones"
      },
      noResults: "No se encontraron credenciales que coincidan con tus criterios.",
      createButton: "Crear Plantilla"
    },
    dashboard: {
      description: "Vista general de tu plataforma de gestión de credenciales digitales",
      loading: "Cargando dashboard...",
      recentActivity: "Actividad Reciente",
      recentActivityDescription: "Rastrea las últimas emisiones y aceptaciones de credenciales aquí.",
      quickActions: "Acciones Rápidas",
      quickActionsDescription: "Accede a acciones y atajos de uso frecuente."
    },
    session: {
      expired: "Sesión expirada por inactividad"
    }
  },
  en: {
    appTitle: "Badge Claimed",
    login: {
      title: "Log in",
      email: "Email",
      password: "Password", 
      remember: "Remember me",
      submit: "Log in",
      register: "Don't have an account yet? Register",
      forgotPassword: "Forgot my password?",
      errors: {
        invalid: "Invalid credentials",
        required: "Required",
        email: "Invalid email",
        passLen: "Min 7 characters"
      }
    },
    register: {
      title: "Create a Badge Claimed Account",
      firstName: "First Name",
      lastName: "Last Name",
      country: "Select Country",
      email: "Email address",
      password: "Password",
      submit: "Create Account",
      login: "I have an account",
      success: "User created. Redirecting to login...",
      exists: "Email already registered",
      hero: {
        title: "Advance Your Career with Badge Claimed",
        description: "Join a global community of professionals, recruiters, and employers with Certiprof and:",
        benefits: [
          "Expand your expertise with industry-recognized certifications",
          "Make your skills visible to decision-makers in your organization",
          "Gain credentials that can count toward academic credits",
          "Unlock new career growth opportunities"
        ]
      },
      updates: "Get exclusive updates on new certifications, industry blogs, and career development from Badge Claimed.",
      terms: "I agree to the Terms of Service and Privacy Policy"
    },
    navbar: {
      dashboard: "Dashboard",
      badges: "Badges",
      earners: "Earners",
      createTemplate: "Create Template",
      issue: "Issue",
      profile: "View profile",
      logout: "Sign out",
      mainMenu: "Main menu"
    },
    kpi: {
      issued: "Issued credentials",
      accepted: "Accepted credentials",
      shared: "Shared credentials", 
      pending: "Pending credentials"
    },
    earners: {
      title: "Earners",
      search: "Search by earner or badge name",
      allStatus: "All Status",
      status: {
        pending: "Pending",
        accepted: "Accepted",
        shared: "Shared"
      },
      columns: {
        earner: "Earner",
        badge: "Badge Name", 
        lastChanged: "Last Changed",
        status: "Badge Status"
      },
      export: "Export CSV",
      rowsPerPage: "Rows per page:",
      previous: "Previous",
      next: "Next",
      pageOf: "Page {current} of {total}",
      showing: "{start}-{end} of {total}"
    },
    createTemplate: {
      title: "Create Template",
      templateDetails: "Template Details",
      addImage: "Add an image",
      imageRequirements: "Badge templates must use square images in PNG format, with dimensions between 600x600 and 2048x2048 pixels.",
      publishTemplate: "Publish Template",
      saveAsDraft: "Save as draft",
      cancel: "Cancel",
      recipientType: "Recipient type",
      name: "Name",
      description: "Description",
      learnMore: "Learn more",
      linkedinCompanyId: "LinkedIn Company ID",
      earnThisBadge: "Earn This Badge",
      earnBadgeDescription: "Display a button on this template that directly connects Badge Claimed users with the opportunity to earn this badge.",
      displayEarnButton: "Display 'Earn This Badge' Button",
      buttonLink: "Button Link",
      attributes: "Attributes",
      attributesDescription: "Attributes improve your badge's overall discoverability, as well as the likelihood it will be recommended to Badge Claimed users. Learn more about attributes here.",
      type: "Type",
      level: "Level",
      time: "Time",
      cost: "Cost",
      selectOne: "Select One",
      criteria: "Criteria",
      criteriaType: "Criteria type",
      urlToActivity: "URL to activity",
      addCriteria: "Add criteria",
      skills: "Skills",
      addSkill: "Add a skill",
      enterSkillName: "Enter skill name",
      addButton: "Add",
      addedSkills: "Added Skills:",
      minimumSkillsMessage: "You must add at least {count} more skills (minimum 3).",
      skillRequirementsMet: "Minimum skill requirements met! ({count}/3+)",
      standards: "Standards",
      addStandard: "Add Standard",
      addNewStandard: "Add New Standard",
      standardName: "Standard name",
      urlToStandard: "URL to standard",
      requiredFieldsMissing: "Required fields missing",
      createTemplateSubtitle: "Create a new badge template for your organization",
      backToBadges: "Back to Badges",
      charactersCount: "characters",
      upload: "Upload",
      clickOrDrag: "Click or drag",
      dropHere: "Drop here",
      requirements: "Requirements:",
      pngFormat: "• PNG format",
      squareAspect: "• Square (1:1)",
      sizeRange: "• 600-2048px",
      maxSize: "• Max 10MB",
      namePlaceholder: "Enter badge name...",
      descriptionPlaceholder: "Describe what this badge represents and the criteria for earning it...",
      linkedinPlaceholder: "Enter LinkedIn Company ID...",
      linkedinHelperText: "This helps recipients add the credential to their LinkedIn profile",
      earnBadgeUrlHelperText: "URL where users will be redirected to earn this badge",
      earnBadgeNoButtonNote: "💡 The \"Earn This Badge\" button will not be displayed on your template",
      badgeImage: "Badge Image",
      individual: "Individual User",
      organization: "Organization",
      team: "Team",
      optional: "(Optional)",
      yes: "Yes",
      no: "No"
    },
    badges: {
      description: "Manage your badge templates and track their usage",
      searchPlaceholder: "Search templates...",
      allStatus: "All Status",
      published: "Published",
      draft: "Draft",
      columns: {
        name: "Name",
        state: "State",
        upload: "Upload",
        issued: "Issued",
        actions: "Actions"
      },
      noResults: "No badges found matching your criteria.",
      createButton: "Create Template"
    },
    dashboard: {
      description: "Overview of your digital badge management platform",
      loading: "Loading dashboard...",
      recentActivity: "Recent Activity",
      recentActivityDescription: "Track the latest badge issuances and acceptances here.",
      quickActions: "Quick Actions",
      quickActionsDescription: "Access frequently used actions and shortcuts."
    },
    session: {
      expired: "Session expired due to inactivity"
    }
  }
};