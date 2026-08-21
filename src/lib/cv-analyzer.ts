import type {
    CvAnalyzerAnswers,
    CvAnalyzerFinding,
    CvAnalyzerResult,
    CvAnalyzerSectionResult,
  } from "@/types/cv-analyzer";
  import type { Locale } from "@/types/common";
  
  interface SectionDefinition {
    id: string;
    patterns: readonly string[];
  }
  
  const sectionDefinitions: readonly SectionDefinition[] = [
    {
      id: "summary",
      patterns: [
        "summary",
        "professional summary",
        "profile",
        "objective",
        "نبذة",
        "ملخص",
        "الهدف المهني",
      ],
    },
    {
      id: "experience",
      patterns: [
        "experience",
        "work experience",
        "employment",
        "professional experience",
        "الخبرة",
        "الخبرات",
        "الخبرة العملية",
      ],
    },
    {
      id: "education",
      patterns: [
        "education",
        "academic background",
        "qualifications",
        "التعليم",
        "المؤهلات",
        "المؤهلات العلمية",
      ],
    },
    {
      id: "skills",
      patterns: [
        "skills",
        "technical skills",
        "core competencies",
        "المهارات",
        "المهارات التقنية",
      ],
    },
    {
      id: "projects",
      patterns: [
        "projects",
        "academic projects",
        "selected projects",
        "المشاريع",
        "المشروعات",
      ],
    },
    {
      id: "certifications",
      patterns: [
        "certifications",
        "certificates",
        "training",
        "courses",
        "الشهادات",
        "الدورات",
        "التدريب",
      ],
    },
  ];
  
  const weakPhrases = [
    "responsible for",
    "worked on",
    "helped with",
    "participated in",
    "duties included",
    "hardworking",
    "team player",
    "fast learner",
    "مسؤول عن",
    "عملت على",
    "ساعدت في",
    "شاركت في",
    "مجتهد",
    "أتعلم بسرعة",
  ];
  
  const actionVerbs = [
    "built",
    "created",
    "developed",
    "designed",
    "implemented",
    "improved",
    "increased",
    "reduced",
    "managed",
    "led",
    "analyzed",
    "automated",
    "optimized",
    "delivered",
    "resolved",
    "launched",
    "طورت",
    "أنشأت",
    "صممت",
    "نفذت",
    "حسنت",
    "أدرت",
    "حللت",
    "قدت",
    "أتمتت",
    "خفضت",
    "زادت",
  ];
  
  const labels = {
    en: {
      sections: {
        summary: "Professional summary",
        experience: "Work experience",
        education: "Education",
        skills: "Skills",
        projects: "Projects",
        certifications: "Certifications and training",
      },
  
      summary: {
        prefix: "Your CV received an estimated score of",
        suffix:
          "This rule-based review evaluates structure, clarity, evidence, relevance, and keyword use. It does not reproduce a specific employer or ATS system.",
      },
  
      strengths: {
        structure:
          "The CV contains several standard professional sections.",
        evidence:
          "The CV includes measurable evidence or numerical results.",
        actionVerbs:
          "The CV uses action-oriented language.",
        targetKeywords:
          "The CV contains terminology related to the target role.",
        sufficientLength:
          "The CV contains enough content for a meaningful review.",
      },
  
      improvements: {
        missingSections:
          "Add important missing CV sections.",
        shortContent:
          "Expand the CV with relevant education, projects, experience, and evidence.",
        excessiveLength:
          "Reduce repetitive or low-value information and prioritize relevant evidence.",
        weakLanguage:
          "Replace passive or generic phrases with clear action-and-result statements.",
        lowEvidence:
          "Add numbers, percentages, time saved, scale, outcomes, or other measurable evidence.",
        poorKeywordMatch:
          "Use accurate terminology from the target job description where supported by real experience.",
        contactRisk:
          "Review personal information and remove unnecessary sensitive data.",
      },
  
      actions: {
        tailor:
          "Tailor the CV for one target role instead of using the same version for every application.",
        achievements:
          "Rewrite experience bullets using action, task, method, and result.",
        evidence:
          "Add measurable evidence to projects and work experience.",
        order:
          "Place the most relevant sections and achievements earlier in the CV.",
        proofread:
          "Check grammar, spelling, dates, job titles, and formatting consistency.",
        verify:
          "Verify every claim before submitting the final CV.",
      },
  
      findings: {
        detected: "Section detected",
        missing: "Section not clearly detected",
        enoughContent:
          "This section appears to contain sufficient content.",
        limitedContent:
          "This section may need more specific information and evidence.",
        goodActionLanguage:
          "Action-oriented language is used.",
        weakActionLanguage:
          "The CV relies heavily on passive or generic wording.",
        measurableEvidence:
          "The CV includes measurable achievements.",
        missingEvidence:
          "Few measurable achievements were detected.",
        goodKeywordMatch:
          "The CV includes several terms from the target role or job description.",
        limitedKeywordMatch:
          "The CV has limited terminology overlap with the target role.",
      },
    },
  
    ar: {
      sections: {
        summary: "الملخص المهني",
        experience: "الخبرة العملية",
        education: "التعليم",
        skills: "المهارات",
        projects: "المشاريع",
        certifications: "الشهادات والتدريب",
      },
  
      summary: {
        prefix: "حصلت سيرتك الذاتية على نتيجة تقديرية قدرها",
        suffix:
          "تعتمد هذه المراجعة على قواعد لتقييم الهيكل والوضوح والأدلة والملاءمة والكلمات المفتاحية، ولا تحاكي نظام توظيف محدداً.",
      },
  
      strengths: {
        structure:
          "تحتوي السيرة الذاتية على عدة أقسام مهنية أساسية.",
        evidence:
          "تتضمن السيرة الذاتية أدلة قابلة للقياس أو نتائج رقمية.",
        actionVerbs:
          "تستخدم السيرة الذاتية لغة تركز على الأفعال والإنجازات.",
        targetKeywords:
          "تتضمن السيرة مصطلحات مرتبطة بالوظيفة المستهدفة.",
        sufficientLength:
          "تحتوي السيرة على محتوى كافٍ لإجراء مراجعة مفيدة.",
      },
  
      improvements: {
        missingSections:
          "أضف الأقسام المهمة المفقودة في السيرة الذاتية.",
        shortContent:
          "وسع السيرة بمعلومات ذات صلة عن التعليم والمشاريع والخبرة والأدلة.",
        excessiveLength:
          "احذف المعلومات المتكررة أو منخفضة القيمة وركز على الأدلة المرتبطة بالوظيفة.",
        weakLanguage:
          "استبدل العبارات العامة أو السلبية بعبارات واضحة توضح الفعل والنتيجة.",
        lowEvidence:
          "أضف أرقاماً أو نسباً أو وقتاً تم توفيره أو حجم العمل أو نتائج قابلة للقياس.",
        poorKeywordMatch:
          "استخدم مصطلحات صحيحة من الوصف الوظيفي عندما تكون مدعومة بخبرة حقيقية.",
        contactRisk:
          "راجع المعلومات الشخصية واحذف البيانات الحساسة غير الضرورية.",
      },
  
      actions: {
        tailor:
          "خصص السيرة لوظيفة مستهدفة واحدة بدلاً من استخدام النسخة نفسها لكل الطلبات.",
        achievements:
          "أعد كتابة نقاط الخبرة باستخدام الفعل والمهمة والطريقة والنتيجة.",
        evidence:
          "أضف أدلة قابلة للقياس إلى المشاريع والخبرة العملية.",
        order:
          "ضع الأقسام والإنجازات الأكثر ارتباطاً بالوظيفة في بداية السيرة.",
        proofread:
          "راجع اللغة والإملاء والتواريخ والمسميات الوظيفية واتساق التنسيق.",
        verify:
          "تحقق من كل ادعاء قبل تقديم النسخة النهائية.",
      },
  
      findings: {
        detected: "تم اكتشاف القسم",
        missing: "لم يتم اكتشاف القسم بوضوح",
        enoughContent:
          "يبدو أن هذا القسم يحتوي على محتوى كافٍ.",
        limitedContent:
          "قد يحتاج هذا القسم إلى معلومات وأدلة أكثر تحديداً.",
        goodActionLanguage:
          "تم استخدام لغة تركز على الأفعال.",
        weakActionLanguage:
          "تعتمد السيرة بشكل كبير على عبارات عامة أو سلبية.",
        measurableEvidence:
          "تتضمن السيرة إنجازات قابلة للقياس.",
        missingEvidence:
          "تم اكتشاف عدد قليل من الإنجازات القابلة للقياس.",
        goodKeywordMatch:
          "تتضمن السيرة عدة مصطلحات من الوظيفة أو الوصف المستهدف.",
        limitedKeywordMatch:
          "يوجد توافق محدود بين مصطلحات السيرة والوظيفة المستهدفة.",
      },
    },
  } as const;
  
  export function analyzeCv(
    answers: CvAnalyzerAnswers,
    locale: Locale
  ): CvAnalyzerResult {
    const text = normalizeText(answers.cvText);
    const wordCount = countWords(text);
  
    const detectedSections = sectionDefinitions
      .filter((section) =>
        section.patterns.some((pattern) =>
          text.includes(pattern.toLowerCase())
        )
      )
      .map((section) => section.id);
  
    const missingSections = sectionDefinitions
      .filter(
        (section) =>
          !detectedSections.includes(section.id)
      )
      .map((section) => section.id);
  
    const actionVerbCount = countMatches(
      text,
      actionVerbs
    );
  
    const weakPhraseCount = countMatches(
      text,
      weakPhrases
    );
  
    const measurableEvidenceCount =
      countMeasurableEvidence(text);
  
    const targetKeywords = extractKeywords(
      `${answers.targetRole} ${answers.jobDescription}`
    );
  
    const cvKeywords = new Set(
      extractKeywords(answers.cvText)
    );
  
    const matchedKeywords =
      targetKeywords.filter((keyword) =>
        cvKeywords.has(keyword)
      );
  
    const missingKeywords =
      targetKeywords
        .filter(
          (keyword) =>
            !cvKeywords.has(keyword)
        )
        .slice(0, 15);
  
    const keywordPercentage =
      targetKeywords.length > 0
        ? Math.round(
            (matchedKeywords.length /
              targetKeywords.length) *
              100
          )
        : 100;
  
    const sectionResults =
      createSectionResults({
        locale,
        detectedSections,
        wordCount,
        actionVerbCount,
        weakPhraseCount,
        measurableEvidenceCount,
        keywordPercentage,
      });
  
    const sectionAverage =
      sectionResults.length > 0
        ? sectionResults.reduce(
            (total, section) =>
              total + section.score,
            0
          ) / sectionResults.length
        : 0;
  
    const lengthScore = getLengthScore(
      wordCount,
      answers.experienceLevel
    );
  
    const overallScore = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          sectionAverage * 0.75 +
            lengthScore * 0.25
        )
      )
    );
  
    const strengths = createStrengths({
      locale,
      detectedSections,
      measurableEvidenceCount,
      actionVerbCount,
      matchedKeywords,
      wordCount,
    });
  
    const improvements = createImprovements({
      locale,
      missingSections,
      wordCount,
      weakPhraseCount,
      measurableEvidenceCount,
      keywordPercentage,
      text,
    });
  
    const recommendedActions = [
      labels[locale].actions.tailor,
      labels[locale].actions.achievements,
      labels[locale].actions.evidence,
      labels[locale].actions.order,
      labels[locale].actions.proofread,
      labels[locale].actions.verify,
    ];
  
    const summary =
      `${labels[locale].summary.prefix} ` +
      `${overallScore}/100. ` +
      labels[locale].summary.suffix;
  
    return {
      overallScore,
      wordCount,
  
      detectedSections: detectedSections.map(
        (section) =>
          getSectionTitle(section, locale)
      ),
  
      missingSections: missingSections.map(
        (section) =>
          getSectionTitle(section, locale)
      ),
  
      sectionResults,
      strengths,
      improvements,
      recommendedActions,
  
      matchedKeywords: matchedKeywords.slice(
        0,
        20
      ),
  
      missingKeywords,
  
      summary,
    };
  }
  
  interface SectionAnalysisContext {
    locale: Locale;
    detectedSections: string[];
    wordCount: number;
    actionVerbCount: number;
    weakPhraseCount: number;
    measurableEvidenceCount: number;
    keywordPercentage: number;
  }
  
  function createSectionResults({
    locale,
    detectedSections,
    wordCount,
    actionVerbCount,
    weakPhraseCount,
    measurableEvidenceCount,
    keywordPercentage,
  }: SectionAnalysisContext): CvAnalyzerSectionResult[] {
    const structureScore = Math.round(
      (detectedSections.length /
        sectionDefinitions.length) *
        100
    );
  
    const clarityScore = Math.max(
      25,
      Math.min(
        100,
        65 +
          actionVerbCount * 3 -
          weakPhraseCount * 5
      )
    );
  
    const evidenceScore = Math.max(
      20,
      Math.min(
        100,
        35 + measurableEvidenceCount * 12
      )
    );
  
    const relevanceScore =
      keywordPercentage;
  
    const contentScore = Math.max(
      20,
      Math.min(
        100,
        wordCount < 150
          ? 35
          : wordCount > 1200
            ? 55
            : 85
      )
    );
  
    return [
      {
        id: "structure",
        title:
          locale === "ar"
            ? "هيكل السيرة"
            : "CV structure",
        score: structureScore,
        findings: sectionDefinitions.map(
          (section) =>
            createFinding(
              `structure-${section.id}`,
              getSectionTitle(
                section.id,
                locale
              ),
              detectedSections.includes(
                section.id
              )
                ? labels[locale].findings
                    .detected
                : labels[locale].findings
                    .missing,
              detectedSections.includes(
                section.id
              )
                ? "good"
                : "warning"
            )
        ),
      },
      {
        id: "clarity",
        title:
          locale === "ar"
            ? "وضوح اللغة"
            : "Language clarity",
        score: clarityScore,
        findings: [
          createFinding(
            "action-language",
            locale === "ar"
              ? "لغة الإنجازات"
              : "Achievement language",
            actionVerbCount >= 3
              ? labels[locale].findings
                  .goodActionLanguage
              : labels[locale].findings
                  .weakActionLanguage,
            actionVerbCount >= 3
              ? "good"
              : "warning"
          ),
        ],
      },
      {
        id: "evidence",
        title:
          locale === "ar"
            ? "الأدلة والنتائج"
            : "Evidence and results",
        score: evidenceScore,
        findings: [
          createFinding(
            "measurable-evidence",
            locale === "ar"
              ? "الإنجازات القابلة للقياس"
              : "Measurable achievements",
            measurableEvidenceCount >= 2
              ? labels[locale].findings
                  .measurableEvidence
              : labels[locale].findings
                  .missingEvidence,
            measurableEvidenceCount >= 2
              ? "good"
              : "critical"
          ),
        ],
      },
      {
        id: "relevance",
        title:
          locale === "ar"
            ? "الملاءمة للوظيفة"
            : "Target-role relevance",
        score: relevanceScore,
        findings: [
          createFinding(
            "keyword-match",
            locale === "ar"
              ? "توافق المصطلحات"
              : "Keyword alignment",
            keywordPercentage >= 35
              ? labels[locale].findings
                  .goodKeywordMatch
              : labels[locale].findings
                  .limitedKeywordMatch,
            keywordPercentage >= 35
              ? "good"
              : "warning"
          ),
        ],
      },
      {
        id: "content",
        title:
          locale === "ar"
            ? "كمية المحتوى"
            : "Content coverage",
        score: contentScore,
        findings: [
          createFinding(
            "content-volume",
            locale === "ar"
              ? "حجم المحتوى"
              : "Content volume",
            wordCount >= 150 &&
            wordCount <= 1200
              ? labels[locale].findings
                  .enoughContent
              : labels[locale].findings
                  .limitedContent,
            wordCount >= 150 &&
            wordCount <= 1200
              ? "good"
              : "warning"
          ),
        ],
      },
    ];
  }
  
  function createStrengths({
    locale,
    detectedSections,
    measurableEvidenceCount,
    actionVerbCount,
    matchedKeywords,
    wordCount,
  }: {
    locale: Locale;
    detectedSections: string[];
    measurableEvidenceCount: number;
    actionVerbCount: number;
    matchedKeywords: string[];
    wordCount: number;
  }): string[] {
    const strengths: string[] = [];
  
    if (detectedSections.length >= 4) {
      strengths.push(
        labels[locale].strengths.structure
      );
    }
  
    if (measurableEvidenceCount >= 2) {
      strengths.push(
        labels[locale].strengths.evidence
      );
    }
  
    if (actionVerbCount >= 3) {
      strengths.push(
        labels[locale].strengths.actionVerbs
      );
    }
  
    if (matchedKeywords.length >= 3) {
      strengths.push(
        labels[locale].strengths.targetKeywords
      );
    }
  
    if (wordCount >= 150) {
      strengths.push(
        labels[locale].strengths.sufficientLength
      );
    }
  
    return strengths.length > 0
      ? strengths
      : [
          locale === "ar"
            ? "تم تقديم محتوى يمكن مراجعته وتحسينه."
            : "The CV contains reviewable content that can be improved.",
        ];
  }
  
  function createImprovements({
    locale,
    missingSections,
    wordCount,
    weakPhraseCount,
    measurableEvidenceCount,
    keywordPercentage,
    text,
  }: {
    locale: Locale;
    missingSections: string[];
    wordCount: number;
    weakPhraseCount: number;
    measurableEvidenceCount: number;
    keywordPercentage: number;
    text: string;
  }): string[] {
    const improvements: string[] = [];
  
    if (missingSections.length > 0) {
      improvements.push(
        labels[locale].improvements
          .missingSections
      );
    }
  
    if (wordCount < 150) {
      improvements.push(
        labels[locale].improvements
          .shortContent
      );
    }
  
    if (wordCount > 1200) {
      improvements.push(
        labels[locale].improvements
          .excessiveLength
      );
    }
  
    if (weakPhraseCount >= 2) {
      improvements.push(
        labels[locale].improvements
          .weakLanguage
      );
    }
  
    if (measurableEvidenceCount < 2) {
      improvements.push(
        labels[locale].improvements
          .lowEvidence
      );
    }
  
    if (keywordPercentage < 35) {
      improvements.push(
        labels[locale].improvements
          .poorKeywordMatch
      );
    }
  
    if (
      /\b\d{6,}\b/.test(text) ||
      text.includes("passport") ||
      text.includes("national id") ||
      text.includes("رقم الهوية") ||
      text.includes("جواز")
    ) {
      improvements.push(
        labels[locale].improvements
          .contactRisk
      );
    }
  
    return improvements;
  }
  
  function getLengthScore(
    wordCount: number,
    experienceLevel:
      CvAnalyzerAnswers["experienceLevel"]
  ): number {
    const expectedRanges = {
      student: [150, 650],
      graduate: [200, 750],
      junior: [250, 850],
      "mid-level": [350, 1000],
      senior: [450, 1200],
    } as const;
  
    const [minimum, maximum] =
      expectedRanges[experienceLevel];
  
    if (
      wordCount >= minimum &&
      wordCount <= maximum
    ) {
      return 100;
    }
  
    if (wordCount < minimum) {
      return Math.max(
        20,
        Math.round(
          (wordCount / minimum) * 100
        )
      );
    }
  
    return Math.max(
      40,
      Math.round(
        100 -
          ((wordCount - maximum) /
            maximum) *
            40
      )
    );
  }
  
  function countWords(value: string): number {
    return value
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }
  
  function normalizeText(value: string): string {
    return value
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }
  
  function countMatches(
    text: string,
    phrases: readonly string[]
  ): number {
    return phrases.reduce(
      (total, phrase) =>
        total +
        countOccurrences(
          text,
          phrase.toLowerCase()
        ),
      0
    );
  }
  
  function countOccurrences(
    text: string,
    phrase: string
  ): number {
    if (!phrase) {
      return 0;
    }
  
    return text.split(phrase).length - 1;
  }
  
  function countMeasurableEvidence(
    text: string
  ): number {
    const patterns = [
      /\b\d+%/g,
      /\b\d+\+?\s+(users|clients|customers|projects|employees|students|systems|applications|reports|tasks)\b/g,
      /\b(sar|usd|aed|pkr)\s?\d+/g,
      /\b\d+\s?(hours|days|weeks|months)\b/g,
      /\b\d+٪/g,
      /\b\d+\s+(عميل|مستخدم|مشروع|موظف|طالب|نظام|تطبيق|تقرير|مهمة)\b/g,
    ];
  
    return patterns.reduce(
      (total, pattern) =>
        total +
        (text.match(pattern)?.length ?? 0),
      0
    );
  }
  
  function extractKeywords(
    value: string
  ): string[] {
    const stopWords = new Set([
      "and",
      "the",
      "for",
      "with",
      "that",
      "this",
      "from",
      "your",
      "you",
      "our",
      "are",
      "will",
      "have",
      "has",
      "job",
      "role",
      "work",
      "في",
      "من",
      "إلى",
      "على",
      "عن",
      "مع",
      "هذا",
      "هذه",
      "التي",
      "الذي",
      "وظيفة",
      "عمل",
    ]);
  
    return Array.from(
      new Set(
        value
          .toLowerCase()
          .replace(/[^\p{L}\p{N}+#. -]/gu, " ")
          .split(/\s+/)
          .map((word) => word.trim())
          .filter(
            (word) =>
              word.length >= 3 &&
              !stopWords.has(word)
          )
      )
    ).slice(0, 50);
  }
  
  function getSectionTitle(
    sectionId: string,
    locale: Locale
  ): string {
    const sectionLabels =
      labels[locale].sections;
  
    return (
      sectionLabels[
        sectionId as keyof typeof sectionLabels
      ] ?? sectionId
    );
  }
  
  function createFinding(
    id: string,
    title: string,
    description: string,
    severity: CvAnalyzerFinding["severity"]
  ): CvAnalyzerFinding {
    return {
      id,
      title,
      description,
      severity,
    };
  }