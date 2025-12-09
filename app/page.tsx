"use client";

import { useState } from 'react';

interface Question {
  id: string;
  text: string;
}

interface QuestionCategory {
  title: string;
  questions: Question[];
}

const questionCategories: QuestionCategory[] = [
  {
    title: '1. 关于核心问题与机会',
    questions: [
      { id: 'q1_1', text: '您认为当前最核心的问题或您看到的最大机会是什么？' },
      { id: 'q1_2', text: '这个问题或机会对谁产生了影响？影响的程度如何？' },
      { id: 'q1_3', text: '如果这个问题不解决，或者这个机会不抓住，会带来什么后果？' },
      { id: 'q1_4', text: '您目前是否有任何数据或观察支持您提出的问题或机会？' },
    ],
  },
  {
    title: '2. 关于用户与价值主张',
    questions: [
      { id: 'q2_1', text: '我们希望解决谁的问题？他们的典型画像是怎样的？' },
      { id: 'q2_2', text: '这些用户当前是如何处理这个问题的？他们有哪些痛点？' },
      { id: 'q2_3', text: '我们能为他们创造什么价值？这种价值与其他解决方案有何不同？' },
      { id: 'q2_4', text: '我们如何验证这些用户需求是真实存在的？' },
    ],
  },
  {
    title: '3. 关于业务目标与衡量',
    questions: [
      { id: 'q3_1', text: '这个产品或功能最终希望为公司带来什么样的业务价值？(例如：提高收入、降低成本、提升用户留存、扩大市场份额、提升品牌影响力等)' },
      { id: 'q3_2', text: '我们如何衡量这个产品或功能的成功？有哪些关键绩效指标（KPIs）？' },
      { id: 'q3_3', text: '这个项目与公司的整体战略目标如何契合？' },
    ],
  },
  {
    title: '4. 关于解决方案的初步构想（如果已有）',
    questions: [
      { id: 'q4_1', text: '您对可能的解决方案有什么初步的设想吗？' },
      { id: 'q4_2', text: '您认为这个解决方案的核心亮点或创新点在哪里？' },
      { id: 'q4_3', text: '这个解决方案可能会带来哪些潜在的风险或挑战？' },
    ],
  },
  {
    title: '5. 关于市场与竞争',
    questions: [
      { id: 'q5_1', text: '在解决类似问题上，市场上有哪些现有的产品或服务？它们的优缺点是什么？' },
      { id: 'q5_2', text: '我们相比于竞争对手的优势和劣势在哪里？' },
      { id: 'q5_3', text: '是否存在潜在的合作伙伴或生态系统？' },
    ],
  },
  {
    title: '6. 关于资源与约束',
    questions: [
      { id: 'q6_1', text: '您对这个项目的预期时间框架是怎样的？' },
      { id: 'q6_2', text: '我们目前有哪些可用的资源（技术、人力、预算等）？' },
      { id: 'q6_3', text: '是否存在任何已知的技术限制、政策法规或其他外部约束？' },
    ],
  },
  {
    title: '7. 关于利益相关者',
    questions: [
      { id: 'q7_1', text: '除了您之外，还有哪些关键的利益相关者需要被纳入讨论？他们的期望或关注点是什么？' },
    ],
  },
];

export default function Home() {
  const [initialTitle, setInitialTitle] = useState('');
  const [initialBackground, setInitialBackground] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [displayTitle, setDisplayTitle] = useState('');
  const [displayBackground, setDisplayBackground] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({}); // To store answers to the detailed questions

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDisplayTitle(initialTitle);
    setDisplayBackground(initialBackground);
    setSubmitted(true);
  };

  const handleAnswerChange = (id: string, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleFinalSubmit = () => {
    console.log("Submitted product exploration information:", {
      initialTitle: displayTitle,
      initialBackground: displayBackground,
      detailedAnswers: answers,
    });
    alert("信息已提交到控制台，产品经理即将与您沟通！");
    // In a real application, this would typically send data to a backend API.
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-6 sm:p-10 border border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 text-center">
          产品探索与需求澄清
        </h1>
        <p className="text-lg text-gray-700 mb-8 text-center">
          请您将我视为您的内部合作伙伴，通过结构化问题帮助我们梳理和明确方向。
        </p>

        {!submitted ? (
          <form onSubmit={handleInitialSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="block text-xl font-semibold text-gray-800 mb-2">
                1. 【标题】是什么？
              </label>
              <textarea
                id="title"
                rows={2}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 resize-y"
                placeholder="例如：开发一个新功能A，优化现有产品B的用户体验，探索某个市场机会，解决某个内部效率问题等"
                value={initialTitle}
                onChange={(e) => setInitialTitle(e.target.value)}
                required
              ></textarea>
            </div>

            <div>
              <label htmlFor="background" className="block text-xl font-semibold text-gray-800 mb-2">
                2. 【背景】是什么？
              </label>
              <textarea
                id="background"
                rows={5}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-gray-900 resize-y"
                placeholder="例如：导致您提出这个想法的触发点、您观察到的现象、面临的挑战、您希望达成的初步目标等，请尽量提供上下文"
                value={initialBackground}
                onChange={(e) => setInitialBackground(e.target.value)}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300 ease-in-out shadow-md"
            >
              提交初步信息，开始深入探讨
            </button>
          </form>
        ) : (
          <div>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-8 rounded-md">
              <p className="font-bold text-blue-800 mb-2">您已提交的初步信息：</p>
              <p className="text-blue-700 mb-1">
                <span className="font-semibold">【标题】:</span> {displayTitle}
              </p>
              <p className="text-blue-700">
                <span className="font-semibold">【背景】:</span> {displayBackground}
              </p>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-6 text-center">
              请您进一步回答以下问题
            </h2>

            <div className="space-y-6">
              {questionCategories.map((category) => (
                <details
                  key={category.title}
                  className="group bg-gray-100 rounded-lg shadow-sm cursor-pointer border border-gray-200"
                >
                  <summary className="flex justify-between items-center p-4 sm:p-5 font-semibold text-lg text-gray-800 list-none hover:bg-gray-200 transition duration-200 rounded-lg">
                    <span>{category.title}</span>
                    <svg
                      className="w-5 h-5 text-gray-600 transform transition-transform duration-200 group-open:rotate-90"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </summary>
                  <div className="p-4 sm:p-5 border-t border-gray-200 bg-white rounded-b-lg space-y-5">
                    {category.questions.map((q) => (
                      <div key={q.id}>
                        <label htmlFor={q.id} className="block text-md font-medium text-gray-700 mb-2">
                          {q.text}
                        </label>
                        <textarea
                          id={q.id}
                          rows={3}
                          className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-gray-800 resize-y"
                          placeholder="请输入您的回答..."
                          value={answers[q.id] || ''}
                          onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        ></textarea>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
            <button
              onClick={handleFinalSubmit}
              className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition duration-300 ease-in-out shadow-md"
            >
              提交所有探索信息
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
