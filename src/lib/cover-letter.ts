import type {
    CoverLetterAnswers,
    CoverLetterResult,
    CoverLetterTone,
  } from "@/types/cover-letter";
  import type { Locale } from "@/types/common";
  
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
    "working",
    "candidate",
    "position",
    "required",
    "preferred",
    "experience",
    "skills",
    "company",
    "team",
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
    "الخبرة",
    "المهارات",
    "الشركة",
    "الفريق",
  ]);
  
  const labels = {
    en: {
      subjectPrefix: "Application for",
      greeting: "Dear Hiring Manager,",
  
      opening: {
        professional:
          "I am writing to express my interest in the {role} position at {company}. My background and current professional direction align well with the requirements of this opportunity.",
  
        confident:
          "I am applying for the {role} position at {company} with confidence that my skills, experience, and practical achievements can contribute positively to your team.",
  
        concise:
          "I am interested in the {role} position at {company}. My background, relevant skills, and practical experience match several of the role's core requirements.",
  
        enthusiastic:
          "I am pleased to apply for the {role} position at {company}. The opportunity strongly matches my professional interests, experience, and motivation to contribute.",
      },
  
      experiencePrefix: {
        student:
          "Through my education, projects, and practical learning,",
        graduate:
          "Through my academic background, projects, and early professional development,",
        junior:
          "Through my early professional experience and practical projects,",
        "mid-level":
          "Through my professional experience and responsibility across relevant projects,",
        senior:
          "Through my extensive professional experience, leadership, and delivery responsibilities,",
      },
  
      motivationPrefix:
        "I am particularly interested in this opportunity because",
  
      closing:
        "I would welcome the opportunity to discuss how my background and skills could support the goals of your team. Thank you for reviewing my application.",
  
      signOff: "Sincerely,",
  
      recommendations: {
        verify:
          "Verify every skill, achievement, and responsibility before submitting the letter.",
  
        customize:
          "Replace general wording with specific information about the company, team, product, or industry.",
  
        evidence:
          "Keep the strongest measurable achievement in the final version.",
  
        length:
          "Keep the final cover letter between approximately 250 and 450 words.",
  
        contact:
          "Add the correct recipient name when it is available.",
  
        proofread:
          "Review grammar, spelling, company name, job title, and contact information.",
      },
    },
  
    ar: {
      subjectPrefix: "طلب التقديم على وظيفة",
      greeting: "السيد/السيدة مسؤول التوظيف المحترم،",
  
      opening: {
        professional:
          "أتقدم باهتمام لشغل وظيفة {role} لدى {company}. تتوافق خلفيتي المهنية واتجاهي الحالي بصورة جيدة مع متطلبات هذه الفرصة.",
  
        confident:
          "أتقدم لوظيفة {role} لدى {company} بثقة في أن مهاراتي وخبرتي وإنجازاتي العملية يمكن أن تقدم قيمة إيجابية لفريق العمل.",
  
        concise:
          "أرغب في التقديم على وظيفة {role} لدى {company}. تتوافق خلفيتي ومهاراتي وخبرتي العملية مع عدد من المتطلبات الأساسية للوظيفة.",
  
        enthusiastic:
          "يسعدني التقديم على وظيفة {role} لدى {company}. تتوافق هذه الفرصة بقوة مع اهتماماتي المهنية وخبرتي ودافعي للمساهمة.",
      },
  
      experiencePrefix: {
        student:
          "من خلال دراستي ومشاريعي وتعلمي العملي،",
        graduate:
          "من خلال خلفيتي الأكاديمية ومشاريعي وتطوري المهني الأولي،",
        junior:
          "من خلال خبرتي المهنية الأولية ومشاريعي العملية،",
        "mid-level":
          "من خلال خبرتي المهنية ومسؤولياتي في المشاريع ذات الصلة،",
        senior:
          "من خلال خبرتي المهنية الواسعة ومسؤولياتي القيادية والتنفيذية،",
      },
  
      motivationPrefix:
        "أهتم بهذه الفرصة بصورة خاصة لأن",
  
      closing:
        "يسعدني مناقشة الكيفية التي يمكن أن تدعم بها خلفيتي ومهاراتي أهداف فريقكم. أشكركم على مراجعة طلبي.",
  
      signOff: "وتفضلوا بقبول الاحترام،",
  
      recommendations: {
        verify:
          "تحقق من صحة كل مهارة وإنجاز ومسؤولية قبل تقديم الخطاب.",
  
        customize:
          "استبدل العبارات العامة بمعلومات محددة عن الشركة أو الفريق أو المنتج أو القطاع.",
  
        evidence:
          "احتفظ بأقوى إنجاز قابل للقياس في النسخة النهائية.",
  
        length:
          "حافظ على طول الخطاب النهائي بين 250 و450 كلمة تقريباً.",
  
        contact:
          "أضف اسم المستلم الصحيح عندما يكون متاحاً.",
  
        proofread:
          "راجع اللغة والإملاء واسم الشركة والمسمى الوظيفي ومعلومات التواصل.",
      },
    },
  } as const;
  
  export function generateCoverLetter(
    answers: CoverLetterAnswers,
    locale: Locale
  ): CoverLetterResult {
    const targetRole = cleanSentence(
      answers.targetRole
    );
  
    const companyName = cleanSentence(
      answers.companyName
    );
  
    const openingParagraph = replaceTemplate(
      labels[locale].opening[answers.tone],
      {
        role: targetRole,
        company: companyName,
      }
    );
  
    const experienceParagraph =
      createExperienceParagraph(
        answers,
        locale
      );
  
    const motivationParagraph =
      createMotivationParagraph(
        answers,
        locale
      );
  
    const closingParagraph =
      labels[locale].closing;
  
    const greeting = labels[locale].greeting;
  
    const signOff =
      `${labels[locale].signOff}\n` +
      cleanSentence(answers.applicantName);
  
    const subject =
      `${labels[locale].subjectPrefix} ` +
      targetRole;
  
    const completeLetter = [
      subject,
      "",
      greeting,
      "",
      openingParagraph,
      "",
      experienceParagraph,
      "",
      motivationParagraph,
      "",
      closingParagraph,
      "",
      signOff,
    ].join("\n");
  
    const jobKeywords = extractKeywords(
      `${answers.targetRole} ${answers.jobDescription}`
    );
  
    const letterKeywords = new Set(
      extractKeywords(completeLetter)
    );
  
    const matchedKeywords =
      jobKeywords.filter((keyword) =>
        letterKeywords.has(keyword)
      );
  
    const missingKeywords =
      jobKeywords
        .filter(
          (keyword) =>
            !letterKeywords.has(keyword)
        )
        .slice(0, 15);
  
    return {
      subject,
      greeting,
      openingParagraph,
      experienceParagraph,
      motivationParagraph,
      closingParagraph,
      signOff,
      completeLetter,
  
      matchedKeywords:
        matchedKeywords.slice(0, 20),
  
      missingKeywords,
  
      recommendations: [
        labels[locale].recommendations.verify,
        labels[locale].recommendations.customize,
        labels[locale].recommendations.evidence,
        labels[locale].recommendations.length,
        labels[locale].recommendations.contact,
        labels[locale].recommendations.proofread,
      ],
  
      wordCount:
        countWords(completeLetter),
    };
  }
  
  function createExperienceParagraph(
    answers: CoverLetterAnswers,
    locale: Locale
  ): string {
    const prefix =
      labels[locale].experiencePrefix[
        answers.experienceLevel
      ];
  
    const summary = cleanSentence(
      answers.professionalSummary
    );
  
    const skills = cleanSentence(
      answers.keySkills
    );
  
    const achievements = cleanSentence(
      answers.achievements
    );
  
    if (locale === "ar") {
      return (
        `${prefix} طورت خبرة مرتبطة بـ ${summary}. ` +
        `تشمل مهاراتي ذات الصلة ${skills}. ` +
        `ومن أبرز الأدلة العملية على ذلك ${achievements}.`
      );
    }
  
    return (
      `${prefix} I have developed experience in ${summary}. ` +
      `My relevant capabilities include ${skills}. ` +
      `A key example of my practical contribution is ${achievements}.`
    );
  }
  
  function createMotivationParagraph(
    answers: CoverLetterAnswers,
    locale: Locale
  ): string {
    const motivation = cleanSentence(
      answers.motivation
    );
  
    const jobContext = createJobContext(
      answers.jobDescription,
      locale
    );
  
    if (locale === "ar") {
      return (
        `${labels.ar.motivationPrefix} ${motivation}. ` +
        `${jobContext}`
      );
    }
  
    return (
      `${labels.en.motivationPrefix} ${motivation}. ` +
      `${jobContext}`
    );
  }
  
  function createJobContext(
    jobDescription: string,
    locale: Locale
  ): string {
    const keywords = extractKeywords(
      jobDescription
    ).slice(0, 5);
  
    if (keywords.length === 0) {
      return locale === "ar"
        ? "كما أن طبيعة المسؤوليات تتوافق مع اتجاهي المهني الحالي."
        : "The responsibilities also align with my current professional direction.";
    }
  
    const joined = keywords.join(
      locale === "ar" ? "، " : ", "
    );
  
    return locale === "ar"
      ? `كما أن تركيز الوظيفة على ${joined} يتوافق مع المهارات التي أعمل على تطبيقها وتطويرها.`
      : `The role's focus on ${joined} also aligns with the capabilities I am applying and continuing to develop.`;
  }
  
  function replaceTemplate(
    template: string,
    values: Record<string, string>
  ): string {
    return Object.entries(values).reduce(
      (result, [key, value]) =>
        result.replaceAll(
          `{${key}}`,
          value
        ),
      template
    );
  }
  
  function cleanSentence(
    value: string
  ): string {
    return value
      .trim()
      .replace(/\s+/g, " ")
      .replace(/[.!?،؛]+$/u, "");
  }
  
  function extractKeywords(
    value: string
  ): string[] {
    return Array.from(
      new Set(
        value
          .toLowerCase()
          .replace(
            /[^\p{L}\p{N}+#.-]/gu,
            " "
          )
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
  
  function countWords(
    value: string
  ): number {
    return value
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }