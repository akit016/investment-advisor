import Link from 'next/link';
import { investmentTypes } from '@/lib/investmentTypes';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="container mx-auto px-4 pt-8 pb-4">
        <div className="text-center">
          <span className="text-sm font-medium text-indigo-600 tracking-wide uppercase">
            Investment Style Diagnosis
          </span>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="container mx-auto px-4 pt-12 pb-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
            あなたに最適な
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              投資方法
            </span>
            を見つけよう
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
            7つの質問に答えるだけで、あなたの性格・経験・目標にぴったりの投資スタイルを診断します。
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl transition-all duration-200 text-lg"
          >
            診断をスタートする
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </section>

        {/* How it works */}
        <section className="container mx-auto px-4 pb-20">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-12">
            診断の流れ
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: '01',
                title: '質問に回答',
                desc: 'リスク許容度や投資経験など、7つの質問に答えます',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'プロファイル分析',
                desc: '6つの指標であなたの投資家タイプを自動分析',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: '結果を確認',
                desc: 'あなたに合った投資手法トップ3をマッチ度と共に表示',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-indigo-50 text-indigo-600 mb-4">
                  {item.icon}
                </div>
                <div className="text-xs font-bold text-indigo-400 mb-1">
                  STEP {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Investment types preview */}
        <section className="container mx-auto px-4 pb-20">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-4">
            診断対象の投資手法
          </h2>
          <p className="text-center text-slate-500 mb-12">
            8種類の投資手法からあなたに最適なものを提案します
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {investmentTypes.map((type) => (
              <div
                key={type.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-2">{type.icon}</div>
                <div className="text-sm font-medium text-slate-700">
                  {type.name}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/50">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-xs text-slate-400 max-w-2xl mx-auto">
            本サービスは情報提供のみを目的としています。投資助言や特定の金融商品の推奨を行うものではありません。投資判断はご自身の責任で行ってください。
          </p>
        </div>
      </footer>
    </div>
  );
}
