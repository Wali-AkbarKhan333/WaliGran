import type {
    AtsKeywordResult,
    AtsScannerAnswers,
    AtsScannerCategory,
    AtsScannerFinding,
    AtsScannerResult,
  } from "@/types/ats-scanner";
  import type { Locale } from "@/types/common";
  
  const commonStopWords = new Set([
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
    "working",
    "required",
    "requirements",
    "preferred",
    "candidate",
    "position",
    "responsibilities",
    "skills",
    "experience",
    "years",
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
    "العمل",
    "وظيفة",
    "المطلوب",
    "المتطلبات",
    "الخبرة",
    "المهارات",
    "سنوات",
  ]);
  
  const weakPhrases = [
    "responsible for",
    "worked on",
    "helped with",
    "participated in",
    "duties included",
    "hardworking",
    "team player",
    "fast learner",
    "responsibility for",
    "مسؤول عن",
    "عملت على",
    "ساعدت في",
    "شاركت في",
    "المهام شملت",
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
    "configured",
    "deployed",
    "maintained",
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
    "نشرت",
    "هيأت",
  ];
  
  const labels = {
    en: {
      summary: {
        prefix:
          "Your estimated ATS alignment score is",
        suffix:
          "This scanner uses general rule-based comparisons and does not reproduce a specific employer's applicant-tracking system.",
      },
  
      categories: {
        keywords: "Keyword alignment",
        formatting: "Formatting and parsing",
        evidence: "Evidence and achievements",
        readability: "Readability and clarity",
      },
  
      findings: {
        strongKeywordMatch:
          "The CV contains a strong proportion of relevant terminology from the job description.",
        moderateKeywordMatch:
          "The CV contains some relevant terminology, but important terms may still be missing.",
        weakKeywordMatch:
          "The CV has limited terminology overlap with the target job description.",
  
        simpleFormatting:
          "No major text-based formatting risks were detected.",
        formattingRisks:
          "The CV contains symbols or structures that may reduce automated readability.",
  
        measurableEvidence:
          "The CV includes measurable results and achievements.",
        limitedEvidence:
          "The CV contains limited measurable evidence.",
  
        actionLanguage:
          "The CV uses clear action-oriented wording.",
        weakLanguage:
          "The CV relies on passive or generic wording.",
  
        suitableLength:
          "The CV length appears reasonable for the selected experience level.",
        unsuitableLength:
          "The CV may be too short or too long for the selected experience level.",
      },
  
      strengths: {
        keywords:
          "The CV includes several relevant terms from the job description.",
        evidence:
          "The CV includes measurable achievements or numerical evidence.",
        actionLanguage:
          "The CV uses action-oriented professional language.",
        readability:
          "The CV is structured as readable text without major parsing risks.",
        length:
          "The CV length is reasonable for the selected experience level.",
      },
  
      improvements: {
        keywords:
          "Add missing role-specific terminology only where it accurately reflects your experience.",
        evidence:
          "Add numbers, percentages, scale, time saved, users served, or other measurable outcomes.",
        actionLanguage:
          "Replace generic responsibilities with action, method, and result statements.",
        formatting:
          "Use clear headings, standard bullet points, simple columns, and consistent date formatting.",
        length:
          "Adjust the CV length and remove repetitive or low-value content.",
        targetRole:
          "Align the professional summary and recent experience with the target role.",
      },
  
      recommendations: {
        tailor:
          "Create a separate CV version for each major target role.",
        prioritize:
          "Place the most relevant skills and achievements earlier in the CV.",
        evidence:
          "Support important keywords with projects, responsibilities, and measurable evidence.",
        verify:
          "Do not add keywords for skills or experience you do not actually possess.",
        formatting:
          "Use a simple text-based layout and avoid excessive graphics, icons, tables, and decorative elements.",
        review:
          "Review the final CV manually for grammar, dates, job titles, and consistency.",
      },
    },
  
    ar: {
      summary: {
        prefix:
          "تبلغ نتيجة توافق سيرتك الذاتية المقدرة مع أنظمة التوظيف",
        suffix:
          "يعتمد هذا الفحص على مقارنة عامة قائمة على قواعد، ولا يحاكي نظام توظيف خاصاً بجهة عمل محددة.",
      },
  
      categories: {
        keywords: "توافق الكلمات المفتاحية",
        formatting: "التنسيق وقابلية التحليل",
        evidence: "الأدلة والإنجازات",
        readability: "الوضوح وسهولة القراءة",
      },
  
      findings: {
        strongKeywordMatch:
          "تتضمن السيرة نسبة قوية من المصطلحات المرتبطة بالوصف الوظيفي.",
        moderateKeywordMatch:
          "تتضمن السيرة بعض المصطلحات المهمة، لكن قد تبقى مصطلحات أساسية مفقودة.",
        weakKeywordMatch:
          "يوجد توافق محدود بين مصطلحات السيرة والوصف الوظيفي المستهدف.",
  
        simpleFormatting:
          "لم يتم اكتشاف مخاطر كبيرة في تنسيق النص.",
        formattingRisks:
          "تحتوي السيرة على رموز أو هياكل قد تقلل سهولة التحليل الآلي.",
  
        measurableEvidence:
          "تتضمن السيرة نتائج وإنجازات قابلة للقياس.",
        limitedEvidence:
          "تحتوي السيرة على أدلة قابلة للقياس بصورة محدودة.",
  
        actionLanguage:
          "تستخدم السيرة لغة واضحة تركز على الأفعال.",
        weakLanguage:
          "تعتمد السيرة على عبارات عامة أو سلبية.",
  
        suitableLength:
          "يبدو طول السيرة مناسباً لمستوى الخبرة المختار.",
        unsuitableLength:
          "قد تكون السيرة قصيرة جداً أو طويلة بالنسبة لمستوى الخبرة المختار.",
      },
  
      strengths: {
        keywords:
          "تتضمن السيرة عدة مصطلحات مرتبطة بالوصف الوظيفي.",
        evidence:
          "تتضمن السيرة إنجازات قابلة للقياس أو أدلة رقمية.",
        actionLanguage:
          "تستخدم السيرة لغة مهنية تركز على الأفعال.",
        readability:
          "تم تنظيم السيرة كنص قابل للقراءة دون مخاطر تحليل كبيرة.",
        length:
          "طول السيرة مناسب لمستوى الخبرة المختار.",
      },
  
      improvements: {
        keywords:
          "أضف المصطلحات المهنية المفقودة فقط عندما تعكس خبرتك بصورة صحيحة.",
        evidence:
          "أضف أرقاماً أو نسباً أو حجم العمل أو الوقت الموفر أو نتائج أخرى قابلة للقياس.",
        actionLanguage:
          "استبدل المسؤوليات العامة بعبارات توضح الفعل والطريقة والنتيجة.",
        formatting:
          "استخدم عناوين واضحة ونقاطاً قياسية وأعمدة بسيطة وتنسيقاً متسقاً للتواريخ.",
        length:
          "عدّل طول السيرة واحذف المحتوى المتكرر أو منخفض القيمة.",
        targetRole:
          "اربط الملخص المهني وأحدث خبراتك بالوظيفة المستهدفة.",
      },
  
      recommendations: {
        tailor:
          "أنشئ نسخة منفصلة من السيرة لكل وظيفة رئيسية تستهدفها.",
        prioritize:
          "ضع المهارات والإنجازات الأكثر ارتباطاً بالوظيفة في بداية السيرة.",
        evidence:
          "ادعم الكلمات المهمة بالمشاريع والمسؤوليات والأدلة القابلة للقياس.",
        verify:
          "لا تضف كلمات مفتاحية لمهارات أو خبرات لا تمتلكها فعلياً.",
        formatting:
          "استخدم تخطيطاً نصياً بسيطاً وتجنب الرسومات والأيقونات والجداول والزخارف المفرطة.",
        review:
          "راجع السيرة النهائية يدوياً للتأكد من اللغة والتواريخ والمسميات والاتساق.",
      },
    },
  } as const;
  
  export function analyzeAtsCompatibility(
    answers: AtsScannerAnswers,
    locale: Locale
  ): AtsScannerResult {
    const normalizedCv = normalizeText(
      answers.cvText
    );
  
    const normalizedJob = normalizeText(
      `${answers.targetRole} ${answers.jobDescription}`
    );
  
    const cvWordCount = countWords(
      answers.cvText
    );
  
    const jobWordCount = countWords(
      answers.jobDescription
    );
  
    const keywordResults =
      createKeywordResults(
        normalizedCv,
        normalizedJob
      );
  
    const matchedKeywords =
      keywordResults
        .filter((item) => item.matched)
        .sort(
          (first, second) =>
            second.importance -
            first.importance
        );
  
    const missingKeywords =
      keywordResults
        .filter((item) => !item.matched)
        .sort(
          (first, second) =>
            second.importance -
            first.importance
        )
        .slice(0, 20);
  
    const totalKeywordImportance =
      keywordResults.reduce(
        (total, item) =>
          total + item.importance,
        0
      );
  
    const matchedKeywordImportance =
      matchedKeywords.reduce(
        (total, item) =>
          total + item.importance,
        0
      );
  
    const keywordMatchScore =
      totalKeywordImportance > 0
        ? Math.round(
            (matchedKeywordImportance /
              totalKeywordImportance) *
              100
          )
        : 0;
  
    const formattingRiskCount =
      detectFormattingRisks(
        answers.cvText
      );
  
    const formattingScore = Math.max(
      30,
      100 - formattingRiskCount * 12
    );
  
    const measurableEvidenceCount =
      countMeasurableEvidence(
        normalizedCv
      );
  
    const actionVerbCount = countActionVerbs(
      normalizedCv,
      actionVerbs
    );
  
    const weakPhraseCount = countMatches(
      normalizedCv,
      weakPhrases
    );
  
    const evidenceScore = Math.max(
      20,
      Math.min(
        100,
        30 +
          measurableEvidenceCount * 12 +
          actionVerbCount * 2 -
          weakPhraseCount * 4
      )
    );
  
    const lengthScore = getLengthScore(
      cvWordCount,
      answers.experienceLevel
    );
  
    const readabilityScore = Math.max(
      20,
      Math.min(
        100,
        Math.round(
          lengthScore * 0.5 +
            Math.min(
              100,
              55 +
                actionVerbCount * 3 -
                weakPhraseCount * 5
            ) *
              0.5
        )
      )
    );
  
    const overallScore = Math.round(
      keywordMatchScore * 0.45 +
        formattingScore * 0.2 +
        evidenceScore * 0.2 +
        readabilityScore * 0.15
    );
  
    const categories =
      createCategories({
        locale,
        keywordMatchScore,
        formattingScore,
        evidenceScore,
        readabilityScore,
        formattingRiskCount,
        measurableEvidenceCount,
        actionVerbCount,
        weakPhraseCount,
        lengthScore,
      });
  
    const strengths = createStrengths({
      locale,
      keywordMatchScore,
      formattingScore,
      measurableEvidenceCount,
      actionVerbCount,
      lengthScore,
    });
  
    const improvements = createImprovements({
      locale,
      keywordMatchScore,
      formattingScore,
      measurableEvidenceCount,
      actionVerbCount,
      weakPhraseCount,
      lengthScore,
    });
  
    const recommendations = [
      labels[locale].recommendations.tailor,
      labels[locale].recommendations
        .prioritize,
      labels[locale].recommendations.evidence,
      labels[locale].recommendations.verify,
      labels[locale].recommendations
        .formatting,
      labels[locale].recommendations.review,
    ];
  
    const summary =
      `${labels[locale].summary.prefix} ` +
      `${overallScore}/100. ` +
      labels[locale].summary.suffix;
  
    return {
      overallScore,
      keywordMatchScore,
      formattingScore,
      evidenceScore,
      readabilityScore,
  
      cvWordCount,
      jobWordCount,
  
      /* All matches count in the score. The list shows the main ones. */
      matchedKeywords:
        matchedKeywords.slice(0, 25),
      missingKeywords,
  
      categories,
  
      strengths,
      improvements,
      recommendations,
  
      summary,
    };
  }
  
  function createKeywordResults(
    cvText: string,
    jobText: string
  ): AtsKeywordResult[] {
    const cvWords = extractWordForms(cvText);

    return groupKeywords(
      jobText,
      commonStopWords
    ).map((group) => {
      const cvCount = countKeyword(
        group,
        cvWords
      );

      return {
        keyword: group.keyword,
        importance: Math.min(5, group.count),
        cvCount,
        jobCount: group.count,
        matched: cvCount > 0,
      };
    });
  }

  /* Text rules shared by the ATS, CV and cover letter tools. */

  /**
   * Words that start with "و" as a root letter and whose remainder is a
   * different real word, so the letter must not be read as "and".
   */
  const wordsStartingWithWaw = new Set([
    "والدين",
    "والدان",
    "والدة",
    "والديه",
    "وسائل",
    "وسائط",
    "وجهات",
    "وصفات",
    "وسادة",
    "وصلات",
    "ورقية",
    "وردية",
  ]);

  /** Lowercase, Western digits, no Arabic vowel marks, single spaces. */
  export function normalizeText(
    value: string
  ): string {
    return value
      .toLowerCase()
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[\u0660-\u0669]/g, (digit) =>
        String(digit.charCodeAt(0) - 0x0660)
      )
      .replace(/٪/g, "%")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** Splits into words without the punctuation around them: "SQL." is "sql". */
  export function extractWords(
    value: string
  ): string[] {
    return normalizeText(value)
      .replace(
        /[^\p{L}\p{N}+#.-]/gu,
        " "
      )
      .split(" ")
      .map((word) =>
        word
          .replace(/^[.-]+(?=[.-])|^-+|[.-]+$/g, "")
          .replace(/^\.(?!\p{L})/u, "")
          /* An Arabic prefix on a Latin word: "وSQL" is "sql". */
          .replace(/^و?(?:ال|بال|لل|ب|ل)?(?=[a-z])/, "")
      )
      .filter(Boolean);
  }

  /**
   * The word itself plus its forms without "و" and without the article
   * (ال، بال، لل). Short remainders are ignored, because taking letters off
   * a short word usually leaves a different word.
   */
  function getWordForms(
    word: string
  ): string[] {
    const forms = [word];

    if (
      /^و\p{L}{4,}$/u.test(word) &&
      !wordsStartingWithWaw.has(word)
    ) {
      forms.push(word.slice(1));
    }

    for (const form of [...forms]) {
      const stem = form.match(
        /^(?:ال|بال|لل)(\p{L}{3,})$/u
      )?.[1];

      if (stem) {
        forms.push(stem);
      }
    }

    return forms;
  }

  export interface KeywordGroup {
    keyword: string;
    forms: ReadonlySet<string>;
    count: number;
  }

  /** Groups the different words of a text, so "التحليل" and "وتحليل" are one. */
  export function groupKeywords(
    value: string,
    stopWords: ReadonlySet<string>
  ): KeywordGroup[] {
    const groups: {
      keyword: string;
      forms: Set<string>;
      count: number;
    }[] = [];
    const ignored = new Set(
      [...stopWords].flatMap(getWordForms)
    );
    const groupByForm = new Map<
      string,
      (typeof groups)[number]
    >();

    for (const word of extractWords(value)) {
      const forms = getWordForms(word);

      if (
        word.length < 3 ||
        forms.some((form) =>
          ignored.has(form)
        )
      ) {
        continue;
      }

      const known = forms.find((form) =>
        groupByForm.has(form)
      );
      let group =
        known === undefined
          ? undefined
          : groupByForm.get(known);

      if (group) {
        group.count += 1;

        /* Show the plain form when the text has one: "التحليل", not "وتحليل". */
        if (
          group.keyword.startsWith("و") &&
          !word.startsWith("و")
        ) {
          group.keyword = word;
        }
      } else {
        group = {
          keyword: word,
          forms: new Set<string>(),
          count: 1,
        };
        groups.push(group);
      }

      for (const form of forms) {
        group.forms.add(form);

        if (!groupByForm.has(form)) {
          groupByForm.set(form, group);
        }
      }
    }

    return groups;
  }

  /** How often each word form occurs, for looking up keyword groups. */
  export function countKeyword(
    group: KeywordGroup,
    words: readonly string[][]
  ): number {
    return words.filter((forms) =>
      forms.some((form) =>
        group.forms.has(form)
      )
    ).length;
  }

  export function extractWordForms(
    value: string
  ): string[][] {
    return extractWords(value).map(
      getWordForms
    );
  }

  /**
   * Counts whole words only, so "led" is not found in "skilled". Arabic verbs
   * may carry "و" before them and an object pronoun after them.
   */
  export function countActionVerbs(
    text: string,
    verbs: readonly string[]
  ): number {
    const known = new Set(verbs);

    return extractWords(text).filter(
      (word) =>
        [
          word,
          word.replace(/^و/, ""),
        ].some(
          (form) =>
            known.has(form) ||
            known.has(
              form.replace(/(?:ها|هم|ه)$/, "")
            )
        )
    ).length;
  }

  const evidencePatterns = [
    /(?<![\d.,])\d[\d.,]*\s?%/g,
    /\b\d+\+?\s+(users|clients|customers|projects|employees|students|systems|applications|reports|tasks)\b/g,
    /\b(sar|usd|aed|pkr)\s?\d+/g,
    /\b\d+\s?(hours|days|weeks|months)\b/g,
    /\d\+?\s*(?:بالمئة|بالمائة|في المئة|في المائة)(?!\p{L})/gu,
    /\d\+?\s+(?:عميلا?|عملاء|مستخدما?|مستخدمين|مشروعا?|مشاريع|مشروعات|موظفا?|موظفين|طالبا?|طالبة|طلاب|طلبة|طالبات|نظاما?|أنظمة|تطبيقا?|تطبيقات|تقريرا?|تقارير|مهمة|مهام)(?!\p{L})/gu,
    /\d\+?\s+(?:ساعة|ساعات|يوما?|أيام|أسبوعا?|أسابيع|شهرا?|أشهر|شهور)(?!\p{L})/gu,
    /\d\+?\s*(?:ريالا?|ريالات)(?!\p{L})/gu,
  ];

  /** Expects text from normalizeText. */
  export function countMeasurableEvidence(
    text: string
  ): number {
    return evidencePatterns.reduce(
      (total, pattern) =>
        total +
        (text.match(pattern)?.length ?? 0),
      0
    );
  }
  
  function detectFormattingRisks(
    text: string
  ): number {
    let risks = 0;
  
    const lines = text.split(/\r?\n/);
  
    if (text.includes("|")) {
      risks += 1;
    }
  
    if (
      /[★◆■●▶✓✔➤]/u.test(text)
    ) {
      risks += 1;
    }
  
    if (
      lines.some(
        (line) => line.length > 180
      )
    ) {
      risks += 1;
    }
  
    if (
      lines.filter(
        (line) =>
          line.trim().length === 0
      ).length >
      lines.length * 0.45
    ) {
      risks += 1;
    }
  
    if (
      /\t{2,}/.test(text)
    ) {
      risks += 1;
    }
  
    if (
      /_{5,}|-{8,}|={8,}/.test(text)
    ) {
      risks += 1;
    }
  
    return risks;
  }
  
  interface CategoryContext {
    locale: Locale;
    keywordMatchScore: number;
    formattingScore: number;
    evidenceScore: number;
    readabilityScore: number;
  
    formattingRiskCount: number;
    measurableEvidenceCount: number;
    actionVerbCount: number;
    weakPhraseCount: number;
    lengthScore: number;
  }
  
  function createCategories({
    locale,
    keywordMatchScore,
    formattingScore,
    evidenceScore,
    readabilityScore,
    formattingRiskCount,
    measurableEvidenceCount,
    actionVerbCount,
    weakPhraseCount,
    lengthScore,
  }: CategoryContext): AtsScannerCategory[] {
    return [
      {
        id: "keywords",
        title:
          labels[locale].categories.keywords,
        score: keywordMatchScore,
        findings: [
          createFinding(
            "keyword-alignment",
            labels[locale].categories
              .keywords,
            keywordMatchScore >= 65
              ? labels[locale].findings
                  .strongKeywordMatch
              : keywordMatchScore >= 35
                ? labels[locale].findings
                    .moderateKeywordMatch
                : labels[locale].findings
                    .weakKeywordMatch,
            keywordMatchScore >= 65
              ? "good"
              : keywordMatchScore >= 35
                ? "warning"
                : "critical"
          ),
        ],
      },
  
      {
        id: "formatting",
        title:
          labels[locale].categories
            .formatting,
        score: formattingScore,
        findings: [
          createFinding(
            "formatting-risks",
            labels[locale].categories
              .formatting,
            formattingRiskCount === 0
              ? labels[locale].findings
                  .simpleFormatting
              : labels[locale].findings
                  .formattingRisks,
            formattingRiskCount === 0
              ? "good"
              : formattingRiskCount <= 2
                ? "warning"
                : "critical"
          ),
        ],
      },
  
      {
        id: "evidence",
        title:
          labels[locale].categories.evidence,
        score: evidenceScore,
        findings: [
          createFinding(
            "measurable-evidence",
            labels[locale].categories.evidence,
            measurableEvidenceCount >= 2
              ? labels[locale].findings
                  .measurableEvidence
              : labels[locale].findings
                  .limitedEvidence,
            measurableEvidenceCount >= 2
              ? "good"
              : "warning"
          ),
  
          createFinding(
            "action-language",
            labels[locale].categories
              .readability,
            actionVerbCount >= 3 &&
            weakPhraseCount <= 2
              ? labels[locale].findings
                  .actionLanguage
              : labels[locale].findings
                  .weakLanguage,
            actionVerbCount >= 3 &&
            weakPhraseCount <= 2
              ? "good"
              : "warning"
          ),
        ],
      },
  
      {
        id: "readability",
        title:
          labels[locale].categories
            .readability,
        score: readabilityScore,
        findings: [
          createFinding(
            "length",
            labels[locale].categories
              .readability,
            lengthScore >= 75
              ? labels[locale].findings
                  .suitableLength
              : labels[locale].findings
                  .unsuitableLength,
            lengthScore >= 75
              ? "good"
              : "warning"
          ),
        ],
      },
    ];
  }
  
  function createStrengths({
    locale,
    keywordMatchScore,
    formattingScore,
    measurableEvidenceCount,
    actionVerbCount,
    lengthScore,
  }: {
    locale: Locale;
    keywordMatchScore: number;
    formattingScore: number;
    measurableEvidenceCount: number;
    actionVerbCount: number;
    lengthScore: number;
  }): string[] {
    const strengths: string[] = [];
  
    if (keywordMatchScore >= 50) {
      strengths.push(
        labels[locale].strengths.keywords
      );
    }
  
    if (measurableEvidenceCount >= 2) {
      strengths.push(
        labels[locale].strengths.evidence
      );
    }
  
    if (actionVerbCount >= 3) {
      strengths.push(
        labels[locale].strengths
          .actionLanguage
      );
    }
  
    if (formattingScore >= 75) {
      strengths.push(
        labels[locale].strengths.readability
      );
    }
  
    if (lengthScore >= 75) {
      strengths.push(
        labels[locale].strengths.length
      );
    }
  
    return strengths.length > 0
      ? strengths
      : [
          locale === "ar"
            ? "تم توفير محتوى يمكن تحسينه وتخصيصه للوظيفة المستهدفة."
            : "The CV contains content that can be improved and tailored to the target role.",
        ];
  }
  
  function createImprovements({
    locale,
    keywordMatchScore,
    formattingScore,
    measurableEvidenceCount,
    actionVerbCount,
    weakPhraseCount,
    lengthScore,
  }: {
    locale: Locale;
    keywordMatchScore: number;
    formattingScore: number;
    measurableEvidenceCount: number;
    actionVerbCount: number;
    weakPhraseCount: number;
    lengthScore: number;
  }): string[] {
    const improvements: string[] = [];
  
    if (keywordMatchScore < 50) {
      improvements.push(
        labels[locale].improvements.keywords,
        labels[locale].improvements
          .targetRole
      );
    }
  
    if (measurableEvidenceCount < 2) {
      improvements.push(
        labels[locale].improvements.evidence
      );
    }
  
    if (
      actionVerbCount < 3 ||
      weakPhraseCount > 2
    ) {
      improvements.push(
        labels[locale].improvements
          .actionLanguage
      );
    }
  
    if (formattingScore < 75) {
      improvements.push(
        labels[locale].improvements
          .formatting
      );
    }
  
    if (lengthScore < 75) {
      improvements.push(
        labels[locale].improvements.length
      );
    }
  
    return Array.from(
      new Set(improvements)
    );
  }
  
  function getLengthScore(
    wordCount: number,
    experienceLevel:
      AtsScannerAnswers["experienceLevel"]
  ): number {
    const ranges = {
      student: [150, 650],
      graduate: [200, 750],
      junior: [250, 850],
      "mid-level": [350, 1000],
      senior: [450, 1200],
    } as const;
  
    const [minimum, maximum] =
      ranges[experienceLevel];
  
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
  
  function countMatches(
    text: string,
    phrases: readonly string[]
  ): number {
    return phrases.reduce(
      (total, phrase) =>
        total +
        (text.split(
          phrase.toLowerCase()
        ).length -
          1),
      0
    );
  }
  
  function countWords(
    value: string
  ): number {
    return value
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }
  
  function createFinding(
    id: string,
    title: string,
    description: string,
    severity: AtsScannerFinding["severity"]
  ): AtsScannerFinding {
    return {
      id,
      title,
      description,
      severity,
    };
  }