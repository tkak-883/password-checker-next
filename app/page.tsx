'use client'
import { useState } from 'react'

const PasswordStrengthChecker = () => {
  const [password, setPassword] = useState('')
  const [showStrength, setShowStrength] = useState(false)

  // パスワード強度を計算する関数
  const calculateStrength = (pwd: string) => {
    let score = 0
    const checks = {
      length: pwd.length >= 8,
      hasLower: /[a-z]/.test(pwd),
      hasUpper: /[A-Z]/.test(pwd),
      hasNumber: /\d/.test(pwd),
      hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>?]/.test(pwd),
      noSequence: !/(.)\1{2,}/.test(pwd), // 3文字以上の繰り返しなし
      minLength: pwd.length >= 12
    }

    // スコア計算
    if (checks.length) score += 1
    if (checks.hasLower) score += 1
    if (checks.hasUpper) score += 1
    if (checks.hasNumber) score += 1
    if (checks.hasSpecial) score += 1
    if (checks.noSequence) score += 1
    if (checks.minLength) score += 1

    return { score, checks }
  }

  // 強度レベルを取得する関数
  const getStrengthLevel = (score: number) => {
    if (score <= 2) return { level: '弱い', color: 'bg-red-500', width: '25%' }
    if (score <= 4) return { level: '普通', color: 'bg-yellow-500', width: '50%' }
    if (score <= 5) return { level: '強い', color: 'bg-green-500', width: '75%' }
    return { level: '非常に強い', color: 'bg-green-600', width: '100%' }
  }

  // 改善アドバイスを生成する関数
  const getAdvice = (checks: any) => {
    const advice = []
    if (!checks.length) advice.push('8文字以上にしてください')
    if (!checks.minLength) advice.push('12文字以上にするとより安全です')
    if (!checks.hasLower) advice.push('小文字を含めてください')
    if (!checks.hasUpper) advice.push('大文字を含めてください')
    if (!checks.hasNumber) advice.push('数字を含めてください')
    if (!checks.hasSpecial) advice.push('記号(!@#$%^&*等)を含めてください')
    if (!checks.noSequence) advice.push('同じ文字の連続は避けてください')
    
    return advice
  }

  const handleCheck = () => {
    setShowStrength(true)
  }

  const { score, checks } = calculateStrength(password)
  const strengthInfo = getStrengthLevel(score)
  const advice = getAdvice(checks)

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        パスワード強度チェッカー
      </h1>
      
      {/* パスワード入力欄 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          パスワードを入力してください
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="パスワードを入力..."
        />
      </div>

      {/* 判定ボタン */}
      <button
        onClick={handleCheck}
        disabled={!password}
        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
      >
        判定する
      </button>

      {/* 強度表示 */}
      {showStrength && password && (
        <div className="mt-6">
          {/* 強度バー */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">強度</span>
              <span className={`text-sm font-semibold ${
                strengthInfo.level === '弱い' ? 'text-red-500' :
                strengthInfo.level === '普通' ? 'text-yellow-500' :
                strengthInfo.level === '強い' ? 'text-green-500' :
                'text-green-600'
              }`}>
                {strengthInfo.level}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ease-out ${strengthInfo.color}`}
                style={{ width: strengthInfo.width }}
              ></div>
            </div>
          </div>

          {/* スコア表示 */}
          <div className="mb-4">
            <span className="text-sm text-gray-600">
              スコア: {score}/7
            </span>
          </div>

          {/* 改善アドバイス */}
          {advice.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <h3 className="text-sm font-semibold text-blue-800 mb-2">
                改善アドバイス
              </h3>
              <ul className="text-sm text-blue-700 space-y-1">
                {advice.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 完璧な場合のメッセージ */}
          {advice.length === 0 && (
            <div className="bg-green-50 border border-green-200 rounded-md p-4">
              <p className="text-sm text-green-800 font-semibold">
                ✅ 非常に安全なパスワードです！
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-8">
      <PasswordStrengthChecker />
    </main>
  )
}