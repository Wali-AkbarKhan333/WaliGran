import type {
    InterviewCoachAnswerRecord,
    InterviewCoachEvaluation,
    InterviewCoachQuestion,
    InterviewCoachQuestionType,
    InterviewCoachSessionResult,
    InterviewCoachSetupAnswers,
  } from "@/types/interview-coach";
  import type { Locale } from "@/types/common";
  
  interface QuestionTemplate {
    type: InterviewCoachQuestionType;
    question: {
      en: string;
      ar: string;
    };
    purpose: {
      en: string;
      ar: string;
    };
    guidance: {
      en: string[];
      ar: string[];
    };
  }
  
  const questionTemplates: readonly QuestionTemplate[] = [
    {
      type: "behavioral",
  
      question: {
        en: "Tell me about a difficult problem you faced and how you resolved it.",
        ar: "حدثني عن مشكلة صعبة واجهتها وكيف تعاملت معها.",
      },
  
      purpose: {
        en: "Evaluates problem solving, ownership, decision-making, and practical judgment.",
        ar: "يقيم حل المشكلات وتحمل المسؤولية واتخاذ القرار والحكم العملي.",
      },
  
      guidance: {
        en: [
          "Describe the situation clearly.",
          "Explain your specific responsibility.",
          "Describe the actions you personally took.",
          "State the result and what you learned.",
        ],
  
        ar: [
          "صف الموقف بوضوح.",
          "وضح مسؤوليتك المحددة.",
          "اشرح الإجراءات التي قمت بها شخصياً.",
          "اذكر النتيجة وما تعلمته.",
        ],
      },
    },
  
    {
      type: "behavioral",
  
      question: {
        en: "Describe a time when you worked with a difficult team member or stakeholder.",
        ar: "صف موقفاً عملت فيه مع عضو فريق أو صاحب مصلحة كان التعامل معه صعباً.",
      },
  
      purpose: {
        en: "Evaluates communication, conflict management, professionalism, and teamwork.",
        ar: "يقيم التواصل وإدارة الخلافات والمهنية والعمل الجماعي.",
      },
  
      guidance: {
        en: [
          "Avoid blaming the other person.",
          "Explain the communication difficulty.",
          "Describe how you handled the issue.",
          "State the final outcome.",
        ],
  
        ar: [
          "تجنب إلقاء اللوم على الطرف الآخر.",
          "وضح صعوبة التواصل.",
          "اشرح كيف تعاملت مع المشكلة.",
          "اذكر النتيجة النهائية.",
        ],
      },
    },
  
    {
      type: "behavioral",
  
      question: {
        en: "Tell me about a time you made a mistake. What did you do afterward?",
        ar: "حدثني عن موقف ارتكبت فيه خطأ. ماذا فعلت بعد ذلك؟",
      },
  
      purpose: {
        en: "Evaluates accountability, learning ability, honesty, and corrective action.",
        ar: "يقيم تحمل المسؤولية والقدرة على التعلم والصدق والإجراء التصحيحي.",
      },
  
      guidance: {
        en: [
          "Choose a real but manageable mistake.",
          "Take responsibility directly.",
          "Explain how you corrected it.",
          "Describe how you prevented repetition.",
        ],
  
        ar: [
          "اختر خطأ حقيقياً ولكن يمكن التعامل معه.",
          "تحمل المسؤولية مباشرة.",
          "اشرح كيف صححت الخطأ.",
          "وضح كيف منعت تكراره.",
        ],
      },
    },
  
    {
      type: "situational",
  
      question: {
        en: "How would you handle several urgent tasks with competing deadlines?",
        ar: "كيف ستتعامل مع عدة مهام عاجلة ذات مواعيد نهائية متعارضة؟",
      },
  
      purpose: {
        en: "Evaluates prioritization, planning, communication, and risk management.",
        ar: "يقيم تحديد الأولويات والتخطيط والتواصل وإدارة المخاطر.",
      },
  
      guidance: {
        en: [
          "Explain how you assess urgency and impact.",
          "Describe how you prioritize tasks.",
          "Mention communication with stakeholders.",
          "Explain how you monitor progress.",
        ],
  
        ar: [
          "اشرح كيف تقيم الاستعجال والتأثير.",
          "وضح طريقة ترتيب الأولويات.",
          "اذكر التواصل مع أصحاب المصلحة.",
          "اشرح كيفية متابعة التقدم.",
        ],
      },
    },
  
    {
      type: "situational",
  
      question: {
        en: "What would you do if you received unclear requirements for an important task?",
        ar: "ماذا ستفعل إذا استلمت متطلبات غير واضحة لمهمة مهمة؟",
      },
  
      purpose: {
        en: "Evaluates clarification, analysis, communication, and risk control.",
        ar: "يقيم التوضيح والتحليل والتواصل وضبط المخاطر.",
      },
  
      guidance: {
        en: [
          "Identify the missing information.",
          "Ask focused clarification questions.",
          "Confirm assumptions in writing.",
          "Validate the final understanding before execution.",
        ],
  
        ar: [
          "حدد المعلومات المفقودة.",
          "اطرح أسئلة توضيحية محددة.",
          "أكد الافتراضات كتابة.",
          "تحقق من الفهم النهائي قبل التنفيذ.",
        ],
      },
    },
  
    {
      type: "motivation",
  
      question: {
        en: "Why are you interested in this role and this organization?",
        ar: "لماذا تهتم بهذه الوظيفة وهذه الجهة؟",
      },
  
      purpose: {
        en: "Evaluates motivation, preparation, career direction, and organizational fit.",
        ar: "يقيم الدافع والاستعداد والاتجاه المهني ومدى التوافق مع الجهة.",
      },
  
      guidance: {
        en: [
          "Connect the role with your background.",
          "Mention specific aspects of the organization.",
          "Explain the value you can contribute.",
          "Avoid generic praise.",
        ],
  
        ar: [
          "اربط الوظيفة بخلفيتك.",
          "اذكر جوانب محددة من الجهة.",
          "وضح القيمة التي يمكنك تقديمها.",
          "تجنب المدح العام.",
        ],
      },
    },
  
    {
      type: "motivation",
  
      question: {
        en: "Where do you want your career to develop over the next three to five years?",
        ar: "كيف تريد أن يتطور مسارك المهني خلال السنوات الثلاث إلى الخمس القادمة؟",
      },
  
      purpose: {
        en: "Evaluates career planning, realism, ambition, and alignment with the role.",
        ar: "يقيم التخطيط المهني والواقعية والطموح والتوافق مع الوظيفة.",
      },
  
      guidance: {
        en: [
          "Describe a realistic direction.",
          "Mention skills you want to develop.",
          "Connect the plan with the target role.",
          "Avoid suggesting that the role is temporary.",
        ],
  
        ar: [
          "صف اتجاهاً واقعياً.",
          "اذكر المهارات التي تريد تطويرها.",
          "اربط الخطة بالوظيفة المستهدفة.",
          "تجنب إظهار الوظيفة كمرحلة مؤقتة فقط.",
        ],
      },
    },
  
    {
      type: "technical",
  
      question: {
        en: "Explain a technical concept relevant to the target role as if you were speaking to a non-technical stakeholder.",
        ar: "اشرح مفهوماً تقنياً مرتبطاً بالوظيفة المستهدفة كما لو كنت تتحدث إلى صاحب مصلحة غير تقني.",
      },
  
      purpose: {
        en: "Evaluates technical understanding, communication, simplification, and audience awareness.",
        ar: "يقيم الفهم التقني والتواصل والتبسيط وفهم الجمهور.",
      },
  
      guidance: {
        en: [
          "Choose a concept relevant to the target role.",
          "Use simple language.",
          "Give a practical example.",
          "Explain why the concept matters.",
        ],
  
        ar: [
          "اختر مفهوماً مرتبطاً بالوظيفة.",
          "استخدم لغة بسيطة.",
          "قدم مثالاً عملياً.",
          "وضح أهمية المفهوم.",
        ],
      },
    },
  
    {
      type: "technical",
  
      question: {
        en: "Describe a project in which you applied skills relevant to this role.",
        ar: "صف مشروعاً طبقت فيه مهارات مرتبطة بهذه الوظيفة.",
      },
  
      purpose: {
        en: "Evaluates practical evidence, technical contribution, ownership, and results.",
        ar: "يقيم الأدلة العملية والمساهمة التقنية وتحمل المسؤولية والنتائج.",
      },
  
      guidance: {
        en: [
          "Explain the project objective.",
          "State your specific role.",
          "Describe the tools and methods used.",
          "Explain the result and lessons learned.",
        ],
  
        ar: [
          "اشرح هدف المشروع.",
          "حدد دورك الشخصي.",
          "صف الأدوات والأساليب المستخدمة.",
          "وضح النتيجة والدروس المستفادة.",
        ],
      },
    },
  
    {
      type: "technical",
  
      question: {
        en: "How do you approach diagnosing and resolving an unfamiliar technical problem?",
        ar: "كيف تتعامل مع تشخيص وحل مشكلة تقنية غير مألوفة؟",
      },
  
      purpose: {
        en: "Evaluates technical reasoning, troubleshooting process, research, and validation.",
        ar: "يقيم التفكير التقني وعملية استكشاف الأخطاء والبحث والتحقق.",
      },
  
      guidance: {
        en: [
          "Describe how you reproduce the problem.",
          "Explain how you isolate possible causes.",
          "Mention documentation and testing.",
          "Describe how you confirm the solution.",
        ],
  
        ar: [
          "اشرح كيفية إعادة إنتاج المشكلة.",
          "وضح كيف تعزل الأسباب المحتملة.",
          "اذكر استخدام التوثيق والاختبار.",
          "اشرح كيفية التأكد من الحل.",
        ],
      },
    },
  ];
  
  const labels = {
    en: {
      evaluation: {
        summaryPrefix:
          "Your answer received an estimated score of",
  
        summarySuffix:
          "The review evaluates relevance, structure, evidence, clarity, and answer length.",
      },
  
      strengths: {
        relevant:
          "The answer addresses the interview question directly.",
  
        structured:
          "The answer follows a clear sequence.",
  
        evidence:
          "The answer includes practical evidence or measurable results.",
  
        action:
          "The answer clearly describes personal actions.",
  
        result:
          "The answer explains the outcome.",
  
        clear:
          "The answer is readable and professionally expressed.",
  
        length:
          "The answer length is suitable for an interview response.",
      },
  
      improvements: {
        relevance:
          "Answer the specific question more directly and remove unrelated details.",
  
        situation:
          "Add enough context to explain the situation or challenge.",
  
        task:
          "Clarify your personal responsibility or objective.",
  
        action:
          "Explain the specific actions you personally took.",
  
        result:
          "State the final result, impact, or lesson learned.",
  
        evidence:
          "Add measurable evidence, scope, numbers, or a concrete outcome.",
  
        clarity:
          "Use shorter sentences and a clearer sequence of ideas.",
  
        short:
          "Develop the answer with more specific context, action, and result.",
  
        long:
          "Reduce unnecessary background and focus on the most relevant evidence.",
      },
  
      structures: {
        situation:
          "Situation: Briefly explain the context.",
        task:
          "Task: State your responsibility or objective.",
        action:
          "Action: Explain the steps you personally took.",
        result:
          "Result: State the outcome and what you learned.",
      },
  
      improvedGuidance:
        "Use a direct opening, provide brief context, explain your personal actions in detail, and finish with a clear result or lesson.",
  
      session: {
        strongestRelevance:
          "Answer relevance",
        strongestStructure:
          "Answer structure",
        strongestEvidence:
          "Practical evidence",
        strongestClarity:
          "Communication clarity",
        strongestLength:
          "Answer length",
  
        priorityRelevance:
          "Answer questions more directly.",
        priorityStructure:
          "Use a clearer Situation–Task–Action–Result structure.",
        priorityEvidence:
          "Add stronger examples and measurable evidence.",
        priorityClarity:
          "Improve clarity and reduce vague wording.",
        priorityLength:
          "Adjust answer length to remain focused and complete.",
  
        nextSteps: [
          "Practice each weak answer again using the feedback.",
          "Prepare three strong project or achievement examples.",
          "Add measurable results to your main examples.",
          "Practice answering aloud within two minutes.",
          "Review the target role and prepare relevant technical examples.",
        ],
      },
    },
  
    ar: {
      evaluation: {
        summaryPrefix:
          "حصلت إجابتك على نتيجة تقديرية قدرها",
  
        summarySuffix:
          "تقيم المراجعة مدى الصلة والهيكل والأدلة والوضوح وطول الإجابة.",
      },
  
      strengths: {
        relevant:
          "تجيب الإجابة عن سؤال المقابلة بصورة مباشرة.",
  
        structured:
          "تتبع الإجابة تسلسلاً واضحاً.",
  
        evidence:
          "تتضمن الإجابة أدلة عملية أو نتائج قابلة للقياس.",
  
        action:
          "توضح الإجابة الإجراءات الشخصية بصورة واضحة.",
  
        result:
          "تشرح الإجابة النتيجة النهائية.",
  
        clear:
          "الإجابة واضحة ومكتوبة بصورة مهنية.",
  
        length:
          "طول الإجابة مناسب لإجابة مقابلة.",
      },
  
      improvements: {
        relevance:
          "أجب عن السؤال المحدد بصورة أكثر مباشرة واحذف التفاصيل غير المرتبطة.",
  
        situation:
          "أضف سياقاً كافياً لتوضيح الموقف أو التحدي.",
  
        task:
          "وضح مسؤوليتك أو هدفك الشخصي.",
  
        action:
          "اشرح الإجراءات المحددة التي قمت بها شخصياً.",
  
        result:
          "اذكر النتيجة النهائية أو التأثير أو الدرس المستفاد.",
  
        evidence:
          "أضف أرقاماً أو حجم العمل أو أدلة أو نتائج قابلة للقياس.",
  
        clarity:
          "استخدم جملاً أقصر وتسلسلاً أوضح للأفكار.",
  
        short:
          "وسع الإجابة بسياق وإجراء ونتيجة أكثر تحديداً.",
  
        long:
          "احذف الخلفية غير الضرورية وركز على الأدلة الأكثر ارتباطاً.",
      },
  
      structures: {
        situation:
          "الموقف: اشرح السياق بإيجاز.",
        task:
          "المهمة: حدد مسؤوليتك أو هدفك.",
        action:
          "الإجراء: اشرح الخطوات التي قمت بها شخصياً.",
        result:
          "النتيجة: اذكر النتيجة وما تعلمته.",
      },
  
      improvedGuidance:
        "ابدأ بإجابة مباشرة، ثم قدم سياقاً مختصراً، واشرح إجراءاتك الشخصية بالتفصيل، واختم بنتيجة أو درس واضح.",
  
      session: {
        strongestRelevance:
          "مدى ارتباط الإجابة",
        strongestStructure:
          "هيكل الإجابة",
        strongestEvidence:
          "الأدلة العملية",
        strongestClarity:
          "وضوح التواصل",
        strongestLength:
          "طول الإجابة",
  
        priorityRelevance:
          "أجب عن الأسئلة بصورة أكثر مباشرة.",
        priorityStructure:
          "استخدم هيكل الموقف والمهمة والإجراء والنتيجة بصورة أوضح.",
        priorityEvidence:
          "أضف أمثلة أقوى وأدلة قابلة للقياس.",
        priorityClarity:
          "حسن الوضوح وقلل العبارات العامة.",
        priorityLength:
          "اضبط طول الإجابة لتكون مركزة ومتكاملة.",
  
        nextSteps: [
          "أعد التدريب على كل إجابة ضعيفة باستخدام الملاحظات.",
          "جهز ثلاثة أمثلة قوية عن مشاريع أو إنجازات.",
          "أضف نتائج قابلة للقياس إلى أمثلتك الرئيسية.",
          "تدرب على الإجابة بصوت مرتفع خلال دقيقتين.",
          "راجع الوظيفة المستهدفة وجهز أمثلة تقنية مرتبطة بها.",
        ],
      },
    },
  } as const;
  
  export function generateInterviewQuestions(
    answers: InterviewCoachSetupAnswers,
    locale: Locale
  ): InterviewCoachQuestion[] {
    const selectedTemplates =
      questionTemplates.filter((template) =>
        answers.focusAreas.includes(
          template.type
        )
      );
  
    const source =
      selectedTemplates.length > 0
        ? selectedTemplates
        : questionTemplates;
  
    const roleQuestion =
      createRoleSpecificQuestion(
        answers,
        locale
      );
  
    const orderedQuestions = [
      roleQuestion,
      ...source.map((template, index) => ({
        id: `${template.type}-${index + 1}`,
        type: template.type,
        question:
          template.question[locale],
        purpose:
          template.purpose[locale],
        guidance:
          template.guidance[locale],
      })),
    ];
  
    return removeDuplicateQuestions(
      orderedQuestions
    ).slice(0, answers.questionCount);
  }
  
  export function evaluateInterviewAnswer(
    question: InterviewCoachQuestion,
    answer: string,
    locale: Locale
  ): InterviewCoachEvaluation {
    const normalizedAnswer =
      normalizeText(answer);
  
    const wordCount =
      countWords(answer);
  
    const questionKeywords =
      extractKeywords(question.question);
  
    const answerKeywords = new Set(
      extractKeywords(answer)
    );
  
    const keywordMatches =
      questionKeywords.filter((keyword) =>
        answerKeywords.has(keyword)
      ).length;
  
    const relevanceScore =
      questionKeywords.length > 0
        ? Math.max(
            30,
            Math.min(
              100,
              Math.round(
                (keywordMatches /
                  questionKeywords.length) *
                  100 +
                  35
              )
            )
          )
        : 70;
  
    const situationDetected =
      containsAny(normalizedAnswer, [
        "situation",
        "context",
        "when",
        "during",
        "project",
        "challenge",
        "موقف",
        "سياق",
        "عندما",
        "خلال",
        "مشروع",
        "تحدي",
      ]);
  
    const taskDetected =
      containsAny(normalizedAnswer, [
        "responsibility",
        "task",
        "objective",
        "goal",
        "required",
        "مسؤوليتي",
        "مهمتي",
        "الهدف",
        "مطلوب",
      ]);
  
    const actionDetected =
      containsAny(normalizedAnswer, [
        "i created",
        "i developed",
        "i implemented",
        "i analyzed",
        "i decided",
        "i contacted",
        "i organized",
        "أنشأت",
        "طورت",
        "نفذت",
        "حللت",
        "قررت",
        "تواصلت",
        "نظمت",
      ]);
  
    const resultDetected =
      containsAny(normalizedAnswer, [
        "result",
        "outcome",
        "improved",
        "reduced",
        "increased",
        "completed",
        "learned",
        "النتيجة",
        "تحسن",
        "انخفض",
        "زاد",
        "اكتمل",
        "تعلمت",
      ]);
  
    const structureParts = [
      situationDetected,
      taskDetected,
      actionDetected,
      resultDetected,
    ].filter(Boolean).length;
  
    const structureScore = Math.round(
      (structureParts / 4) * 100
    );
  
    const measurableEvidenceCount =
      countMeasurableEvidence(
        normalizedAnswer
      );
  
    const evidenceScore = Math.max(
      25,
      Math.min(
        100,
        45 +
          measurableEvidenceCount * 18 +
          (resultDetected ? 15 : 0)
      )
    );
  
    const sentenceCount = Math.max(
      1,
      answer
        .split(/[.!?؟]+/)
        .filter(
          (sentence) =>
            sentence.trim().length > 0
        ).length
    );
  
    const averageWordsPerSentence =
      wordCount / sentenceCount;
  
    const clarityScore =
      averageWordsPerSentence <= 28
        ? 90
        : averageWordsPerSentence <= 38
          ? 70
          : 50;
  
    const lengthScore =
      wordCount >= 80 && wordCount <= 250
        ? 100
        : wordCount < 80
          ? Math.max(
              30,
              Math.round(
                (wordCount / 80) * 100
              )
            )
          : Math.max(
              45,
              Math.round(
                100 -
                  ((wordCount - 250) /
                    250) *
                    50
              )
            );
  
    const overallScore = Math.round(
      relevanceScore * 0.2 +
        structureScore * 0.3 +
        evidenceScore * 0.25 +
        clarityScore * 0.15 +
        lengthScore * 0.1
    );
  
    const strengths: string[] = [];
    const improvements: string[] = [];
  
    if (relevanceScore >= 70) {
      strengths.push(
        labels[locale].strengths.relevant
      );
    } else {
      improvements.push(
        labels[locale].improvements.relevance
      );
    }
  
    if (structureScore >= 75) {
      strengths.push(
        labels[locale].strengths.structured
      );
    }
  
    if (!situationDetected) {
      improvements.push(
        labels[locale].improvements.situation
      );
    }
  
    if (!taskDetected) {
      improvements.push(
        labels[locale].improvements.task
      );
    }
  
    if (actionDetected) {
      strengths.push(
        labels[locale].strengths.action
      );
    } else {
      improvements.push(
        labels[locale].improvements.action
      );
    }
  
    if (resultDetected) {
      strengths.push(
        labels[locale].strengths.result
      );
    } else {
      improvements.push(
        labels[locale].improvements.result
      );
    }
  
    if (measurableEvidenceCount > 0) {
      strengths.push(
        labels[locale].strengths.evidence
      );
    } else {
      improvements.push(
        labels[locale].improvements.evidence
      );
    }
  
    if (clarityScore >= 75) {
      strengths.push(
        labels[locale].strengths.clear
      );
    } else {
      improvements.push(
        labels[locale].improvements.clarity
      );
    }
  
    if (wordCount >= 80 && wordCount <= 250) {
      strengths.push(
        labels[locale].strengths.length
      );
    } else if (wordCount < 80) {
      improvements.push(
        labels[locale].improvements.short
      );
    } else {
      improvements.push(
        labels[locale].improvements.long
      );
    }
  
    const summary =
      `${labels[locale].evaluation.summaryPrefix} ` +
      `${overallScore}/100. ` +
      labels[locale].evaluation.summarySuffix;
  
    return {
      overallScore,
      relevanceScore,
      structureScore,
      evidenceScore,
      clarityScore,
      lengthScore,
  
      strengths: Array.from(
        new Set(strengths)
      ),
  
      improvements: Array.from(
        new Set(improvements)
      ),
  
      recommendedStructure: [
        labels[locale].structures.situation,
        labels[locale].structures.task,
        labels[locale].structures.action,
        labels[locale].structures.result,
      ],
  
      improvedAnswerGuidance:
        labels[locale].improvedGuidance,
  
      wordCount,
      summary,
    };
  }
  
  export function createInterviewSessionResult(
    completedAnswers:
      readonly InterviewCoachAnswerRecord[],
    locale: Locale
  ): InterviewCoachSessionResult {
    const averageScore =
      completedAnswers.length > 0
        ? Math.round(
            completedAnswers.reduce(
              (total, record) =>
                total +
                record.evaluation.overallScore,
              0
            ) / completedAnswers.length
          )
        : 0;
  
    const scoreTotals = {
      relevance: averageCategory(
        completedAnswers,
        "relevanceScore"
      ),
  
      structure: averageCategory(
        completedAnswers,
        "structureScore"
      ),
  
      evidence: averageCategory(
        completedAnswers,
        "evidenceScore"
      ),
  
      clarity: averageCategory(
        completedAnswers,
        "clarityScore"
      ),
  
      length: averageCategory(
        completedAnswers,
        "lengthScore"
      ),
    };
  
    const orderedScores =
      Object.entries(scoreTotals).sort(
        (first, second) =>
          second[1] - first[1]
      );
  
    const strongestKey =
      orderedScores[0]?.[0] ??
      "relevance";
  
    const weakestKey =
      orderedScores.at(-1)?.[0] ??
      "evidence";
  
    const sessionLabels =
      labels[locale].session;
  
    const strongestAreaMap = {
      relevance:
        sessionLabels.strongestRelevance,
      structure:
        sessionLabels.strongestStructure,
      evidence:
        sessionLabels.strongestEvidence,
      clarity:
        sessionLabels.strongestClarity,
      length:
        sessionLabels.strongestLength,
    };
  
    const developmentPriorityMap = {
      relevance:
        sessionLabels.priorityRelevance,
      structure:
        sessionLabels.priorityStructure,
      evidence:
        sessionLabels.priorityEvidence,
      clarity:
        sessionLabels.priorityClarity,
      length:
        sessionLabels.priorityLength,
    };
  
    const strengths = Array.from(
      new Set(
        completedAnswers.flatMap(
          (record) =>
            record.evaluation.strengths
        )
      )
    ).slice(0, 6);
  
    const improvements = Array.from(
      new Set(
        completedAnswers.flatMap(
          (record) =>
            record.evaluation.improvements
        )
      )
    ).slice(0, 6);
  
    return {
      averageScore,
  
      strongestArea:
        strongestAreaMap[
          strongestKey as keyof typeof strongestAreaMap
        ],
  
      developmentPriority:
        developmentPriorityMap[
          weakestKey as keyof typeof developmentPriorityMap
        ],
  
      completedAnswers: [
        ...completedAnswers,
      ],
  
      strengths,
      improvements,
  
      nextSteps: [
        ...sessionLabels.nextSteps,
      ],
    };
  }
  
  function createRoleSpecificQuestion(
    answers: InterviewCoachSetupAnswers,
    locale: Locale
  ): InterviewCoachQuestion {
    const targetRole =
      answers.targetRole.trim();
  
    const industry =
      answers.industry.trim();
  
    if (locale === "ar") {
      return {
        id: "role-specific-1",
        type: "motivation",
  
        question:
          `ما الذي يجعلك مناسباً لوظيفة ${targetRole}` +
          `${industry ? ` في قطاع ${industry}` : ""}؟`,
  
        purpose:
          "يقيم مدى فهمك للوظيفة وقدرتك على ربط خلفيتك بمتطلباتها.",
  
        guidance: [
          "ابدأ بملخص مباشر عن ملاءمتك.",
          "اذكر مهارتين أو ثلاث مهارات ذات صلة.",
          "قدم مثالاً عملياً.",
          "اختم بالقيمة التي يمكنك تقديمها.",
        ],
      };
    }
  
    return {
      id: "role-specific-1",
      type: "motivation",
  
      question:
        `What makes you a suitable candidate for the ${targetRole} role` +
        `${industry ? ` in the ${industry} industry` : ""}?`,
  
      purpose:
        "Evaluates your understanding of the role and your ability to connect your background with its requirements.",
  
      guidance: [
        "Start with a direct suitability statement.",
        "Mention two or three relevant strengths.",
        "Provide a practical example.",
        "Finish with the value you can contribute.",
      ],
    };
  }
  
  function removeDuplicateQuestions(
    questions:
      readonly InterviewCoachQuestion[]
  ): InterviewCoachQuestion[] {
    const seen = new Set<string>();
  
    return questions.filter((question) => {
      const key =
        question.question
          .toLowerCase()
          .trim();
  
      if (seen.has(key)) {
        return false;
      }
  
      seen.add(key);
      return true;
    });
  }
  
  function averageCategory(
    records:
      readonly InterviewCoachAnswerRecord[],
    key:
      | "relevanceScore"
      | "structureScore"
      | "evidenceScore"
      | "clarityScore"
      | "lengthScore"
  ): number {
    if (records.length === 0) {
      return 0;
    }
  
    return Math.round(
      records.reduce(
        (total, record) =>
          total +
          record.evaluation[key],
        0
      ) / records.length
    );
  }
  
  function extractKeywords(
    value: string
  ): string[] {
    const stopWords = new Set([
      "tell",
      "about",
      "what",
      "when",
      "where",
      "would",
      "could",
      "your",
      "you",
      "this",
      "that",
      "with",
      "from",
      "how",
      "the",
      "and",
      "for",
      "عن",
      "ماذا",
      "كيف",
      "هذا",
      "هذه",
      "التي",
      "الذي",
      "مع",
      "على",
      "إلى",
      "من",
    ]);
  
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
    );
  }
  
  function countMeasurableEvidence(
    text: string
  ): number {
    const patterns = [
      /\b\d+%/g,
      /\b\d+٪/g,
      /\b\d+\+?\s+(users|clients|projects|employees|students|systems|applications|reports|tasks)\b/g,
      /\b\d+\s+(مستخدم|عميل|مشروع|موظف|طالب|نظام|تطبيق|تقرير|مهمة)\b/g,
      /\b\d+\s?(hours|days|weeks|months)\b/g,
      /\b\d+\s?(ساعة|يوم|أسبوع|شهر)\b/g,
    ];
  
    return patterns.reduce(
      (total, pattern) =>
        total +
        (text.match(pattern)?.length ?? 0),
      0
    );
  }
  
  function containsAny(
    value: string,
    terms: readonly string[]
  ): boolean {
    return terms.some((term) =>
      value.includes(term)
    );
  }
  
  function normalizeText(
    value: string
  ): string {
    return value
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }
  
  function countWords(
    value: string
  ): number {
    return value
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }