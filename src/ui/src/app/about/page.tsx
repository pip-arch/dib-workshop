import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">About Deep AI Researcher</h1>
          
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Project Overview</h2>
            <p className="text-gray-600 mb-3">
              Deep AI Researcher is an advanced AI-powered tool designed to assist researchers, academics, analysts, and knowledge workers in conducting in-depth research across various domains. It automates the discovery, analysis, and synthesis of information from multiple sources, providing comprehensive research outputs with rigorous citation and factual accuracy.
            </p>
            <p className="text-gray-600">
              The system employs a sophisticated research pipeline that analyzes your queries, retrieves relevant information from various sources, and synthesizes the findings into coherent, well-structured reports.
            </p>
          </section>
          
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Core Features</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>Multi-stage research pipeline for in-depth analysis</li>
              <li>Access to information from various sources (web, academic papers, etc.)</li>
              <li>Advanced query analysis to break down complex research questions</li>
              <li>Knowledge synthesis that combines multiple sources into coherent research outputs</li>
              <li>Source citation and traceability for verification</li>
              <li>Interactive research refinement options</li>
            </ul>
          </section>
          
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">How It Works</h2>
            <ol className="list-decimal pl-5 space-y-3 text-gray-600">
              <li>
                <strong>Query Analysis:</strong> The system breaks down your research query into key concepts, sub-questions, and identifies the types of information needed.
              </li>
              <li>
                <strong>Information Retrieval:</strong> Based on the analysis, the system searches multiple sources to gather relevant information.
              </li>
              <li>
                <strong>Knowledge Synthesis:</strong> All gathered information is synthesized into a comprehensive, well-structured research report.
              </li>
              <li>
                <strong>Review and Refinement:</strong> You can review the research results, explore sources, and refine your queries if needed.
              </li>
            </ol>
          </section>
          
          <div className="mt-10 flex justify-center">
            <Link 
              href="/"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try It Now
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
} 