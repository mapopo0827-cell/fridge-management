# Next.js（BFF前提）100項目レビューシート

> 本ドキュメントは **本番・長期保守前提** の設計レビュー基準です。
> PoC・検証・一時対応では一部省略を許容します。

---

## 0. 基本方針（明文化）

### Next.js の役割
- Next.js = **BFF（Backend for Frontend）**
- UI・集約・認証境界を担当
- ドメインロジック・トランザクション・永続化は Laravel に集約

### データ取得ルール
- **初期表示 / 読み取り** → Route Handlers / RSC
- **ユーザー操作起点の再取得・管理画面** → React Query
- **Mutation** → Server Actions を第一選択

### 認可ルール
- middleware：認証（ログイン有無）まで
- **権限チェックは必ず BFF または Laravel 側で実施**

---

## 🏗 推奨構成図

[ Browser ]  
     ↓  
[ Next.js (BFF) ]  
  - Server Components  
  - Server Actions  
  - Route Handlers  
     ↓  
[ Laravel API ]  
     ↓  
[ DB (PostgreSQL) ]  

---

## 🧠 100項目レビュー

## 1. app/がルーティング専用

### ❌ NG
app/
  dashboard/
    useDashboard.ts
    service.ts

### ✅ OK
app/
  dashboard/
    page.tsx

features/
  dashboard/
    hooks/
    services/

---

## 2. page.tsxが薄い

### ❌ NG
export default async function Page() {
  const data = await fetchUser()
  const processed = complexLogic(data)

  return <div>{processed.name}</div>
}

### ✅ OK
import { getUser } from "@/lib/api"
import { UserView } from "@/features/user/ui/UserView"

export default async function Page() {
  const user = await getUser()
  return <UserView user={user} />
}

---

## 3. layout.tsx責務分離

### ❌ NG
export default async function Layout({ children }) {
  const user = await getUser()

  return (
    <div>
      <Header user={user} />
      {children}
    </div>
  )
}

### ✅ OK
import Providers from "./providers"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

---

## 4. Server / Client 分離

### Server Component
import { getUser } from "@/lib/api"
import UserClient from "./UserClient"

export default async function Page() {
  const user = await getUser()
  return <UserClient user={user} />
}

### Client Component
"use client"

type Props = {
  user: { name: string }
}

export default function UserClient({ user }: Props) {
  return <button onClick={() => alert(user.name)}>{user.name}</button>
}

---

## 5. 不要な "use client" なし

### ❌ NG
"use client"

export default function Page() {
  return <div>Static</div>
}

### ✅ OK
export default function Page() {
  return <div>Static</div>
}

---

## 6. appでhooksを使わない

### ❌ NG
"use client"

import { useUser } from "@/features/user/hooks/useUser"

export default function Page() {
  const { data } = useUser()
  return <div>{data?.name}</div>
}

### ✅ OK
import { getUser } from "@/lib/api"

export default async function Page() {
  const user = await getUser()
  return <div>{user.name}</div>
}

---

## 7. ルート設計

### ❌ NG
app/
  page.tsx
  test.tsx
  page2.tsx

### ✅ OK
app/
  (public)/
    login/
      page.tsx
  (authenticated)/
    dashboard/
      page.tsx

---

## 8. providers配置

### ❌ NG
import { QueryClientProvider } from "@tanstack/react-query"

export default function Page() {
  return (
    <QueryClientProvider client={client}>
      <Component />
    </QueryClientProvider>
  )
}

### ✅ OK
"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const client = new QueryClient()

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={client}>
      {children}
    </QueryClientProvider>
  )
}

---

## 9. middleware責務

### ❌ NG
export function middleware(req: any) {
  if (req.nextUrl.pathname === "/pay") {
    doPayment()
  }
}

### ✅ OK
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
  const token = req.cookies.get("session")

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  return NextResponse.next()
}

---

## 10. React Router設計排除

### ❌ NG
import { BrowserRouter, Routes, Route } from "react-router-dom"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

### ✅ OK
export default function Page() {
  return <div>Home</div>
}

import Link from "next/link"

<Link href="/dashboard">Go Dashboard</Link>

---

---

### ② データ取得（10点）
### 11. useEffectでfetchしていない

### ❌ NG
"use client"

import { useEffect, useState } from "react"

export default function Page() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch("/api/user")
      .then(res => res.json())
      .then(setUser)
  }, [])

  return <div>{user?.name}</div>
}

### ✅ OK（RSCで取得）
import { getUser } from "@/lib/api"

export default async function Page() {
  const user = await getUser()
  return <div>{user.name}</div>
}

---

### 12. React Query適切利用

### ❌ NG（初期取得に使う）
"use client"
const { data } = useQuery({
  queryKey: ["user"],
  queryFn: fetchUser
})

### ✅ OK（ユーザー操作時）
"use client"

import { useQuery } from "@tanstack/react-query"

export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
    enabled: false // 明示的に制御
  })
}

---

### 13. 初期取得はRSC

### ❌ NG
"use client"
const { data } = useUser()

### ✅ OK
export default async function Page() {
  const user = await getUser()
  return <UserClient user={user} />
}

---

### 14. キャッシュ設計あり

### ❌ NG
await fetch("/api/user")

### ✅ OK
await fetch("/api/user", {
  cache: "force-cache"
})

await fetch("/api/user", {
  next: { revalidate: 60 }
})

await fetch("/api/user", {
  cache: "no-store"
})

---

### 15. queryKey統一

### ❌ NG
useQuery(["user"])
useQuery(["user", id])
useQuery(["users"])

### ✅ OK
export const queryKeys = {
  user: (id: string) => ["user", id],
  users: () => ["users"]
}

useQuery({
  queryKey: queryKeys.user(id),
  queryFn: () => fetchUser(id)
})

---

### 16. invalidate戦略あり

### ❌ NG
// mutation後に何もしない

### ✅ OK
const queryClient = useQueryClient()

await mutation()

queryClient.invalidateQueries({
  queryKey: ["user"]
})

---

### 17. API層分離

### ❌ NG
await fetch("/api/user")

### ✅ OK
// lib/api/user.ts
export async function getUser() {
  return fetch("/api/user").then(res => res.json())
}

// page.tsx
const user = await getUser()

---

### 18. Orval適切

### ❌ NG（手書きfetch）
await fetch("/api/user")

### ✅ OK
import { getUser } from "@/__generated__/api"

const user = await getUser()

---

### 19. 非同期整理

### ❌ NG
const a = await fetchA()
const b = await fetchB()

### ✅ OK（並列化）
const [a, b] = await Promise.all([
  fetchA(),
  fetchB()
])

---

### 20. 再取得最適化

### ❌ NG
useQuery({
  queryKey: ["user"],
  queryFn: fetchUser,
  refetchOnWindowFocus: true
})

### ✅ OK
useQuery({
  queryKey: ["user"],
  queryFn: fetchUser,
  staleTime: 1000 * 60 * 5,
  refetchOnWindowFocus: false
})

---

---

### ③ 認証・セキュリティ（10点）
---

### 21. Sanctum適切

### ❌ NG（トークン管理している）
localStorage.setItem("token", token)

### ✅ OK（Cookieベース）
await fetch(`${API_URL}/login`, {
  method: "POST",
  credentials: "include"
})

---

### 22. CSRF取得あり

### ❌ NG（CSRFなし）
await fetch(`${API_URL}/login`, {
  method: "POST",
  credentials: "include"
})

### ✅ OK
// 先にCSRF取得
await fetch(`${API_URL}/sanctum/csrf-cookie`, {
  credentials: "include"
})

// その後ログイン
await fetch(`${API_URL}/login`, {
  method: "POST",
  credentials: "include"
})

---

### 23. withCredentials設定

### ❌ NG
await fetch(`${API_URL}/user`)

### ✅ OK
await fetch(`${API_URL}/user`, {
  credentials: "include"
})

---

### 24. JWT未使用

### ❌ NG
const token = localStorage.getItem("jwt")

await fetch("/api/user", {
  headers: {
    Authorization: `Bearer ${token}`
  }
})

### ✅ OK（Cookieのみ）
※ 外部API連携やサービス間通信でのJWT利用は例外として許容
await fetch("/api/user", {
  credentials: "include"
})

---

### 25. Cookie適切

### ❌ NG（JSで触る）
document.cookie = "token=xxx"

### ✅ OK（サーバー管理）
import { cookies } from "next/headers"

export async function getUserFromCookie() {
  const cookieStore = cookies()
  const session = cookieStore.get("laravel_session")

  return session
}

---

### 26. middleware制御

### ❌ NG（画面側で判定）
if (!user) router.push("/login")

### ✅ OK（middlewareで制御）
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
  const session = req.cookies.get("laravel_session")

  if (!session) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  return NextResponse.next()
}

## 26. middleware の責務（補足）

### middleware がやること
- セッション有無チェック
- 未ログイン時リダイレクト

### middleware がやらないこと
- 権限（role / permission）判定
- 業務ルール判定

---

### 27. セキュリティホールなし

### ❌ NG（直接API叩く）
await fetch("http://laravel.local/api/user")

### ✅ OK（BFF経由）
await fetch("/api/user")

---

### 28. 認証状態取得適切

### ❌ NG（Clientで取得）
"use client"
const { data } = useUser()

### ✅ OK（Serverで取得）
import { getUser } from "@/lib/api"

export default async function Page() {
  const user = await getUser()
  return <div>{user.name}</div>
}

---

### 29. エラーハンドリング

### ❌ NG
const res = await fetch("/api/user")
const data = await res.json()

### ✅ OK
const res = await fetch("/api/user")

if (!res.ok) {
  throw new Error("Failed to fetch user")
}

const data = await res.json()

---

### 30. トークン非管理

### ❌ NG
localStorage.setItem("token", token)
sessionStorage.setItem("token", token)

### ✅ OK
// トークンは一切触らない
// Cookie（HttpOnly）に完全委譲

await fetch("/api/user", {
  credentials: "include"
})

---

---

### ④ 設計（10点）
---

### 31. assemblers / hooks / ui 分離

### ❌ NG（全部混在）
export default function UserComponent() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch("/api/user").then(res => res.json()).then(setUser)
  }, [])

  return <div>{user?.name}</div>
}

### ✅ OK
// hooks/useUser.ts
export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: fetchUser
  })
}

// assemblers/userAssembler.ts
export function userAssembler(data: any) {
  return {
    name: data.name
  }
}

// ui/UserView.tsx
export function UserView({ user }: { user: { name: string } }) {
  return <div>{user.name}</div>
}

---

### 32. hooks肥大化なし

### ❌ NG（全部入り）
export function useDashboard() {
  // fetch
  // transform
  // state管理
  // UIロジック
}

### ✅ OK（責務分割）
useUser()
useNotifications()
useDashboardState()

---

### 33. UIロジック分離

### ❌ NG
export function UserView({ user }) {
  const name = user.name.toUpperCase() // ロジック混入

  return <div>{name}</div>
}

### ✅ OK
// assembler
export function userAssembler(user) {
  return {
    displayName: user.name.toUpperCase()
  }
}

// UI
export function UserView({ user }) {
  return <div>{user.displayName}</div>
}

---

### 34. shared適切

### ❌ NG（何でもshared）
shared/
  user/
  dashboard/

### ✅ OK
shared/
  components/
  utils/
  constants/

features/
  user/
  dashboard/

---

### 35. 再利用性あり

### ❌ NG
function ButtonA() {}
function ButtonB() {}

### ✅ OK
export function Button({ children }: { children: React.ReactNode }) {
  return <button>{children}</button>
}

---

### 36. 粒度適切

### ❌ NG（巨大コンポーネント）
export function Dashboard() {
  return (
    <>
      <Header />
      <Sidebar />
      <Content />
      <Footer />
    </>
  )
}

### ✅ OK（分割）
DashboardLayout
DashboardHeader
DashboardContent

---

### 37. 依存整理

### ❌ NG
features/user → features/order → features/user（循環）

### ✅ OK
features/user → shared
features/order → shared

---

### 38. feature独立

### ❌ NG
features/userがdashboardに依存

### ✅ OK
features/user は単体で完結

---

### 39. スケーラブル

### ❌ NG（フラット）
components/
hooks/
utils/

### ✅ OK（feature単位）
features/
  user/
  order/
  product/

---

### 40. 保守性高い

### ❌ NG（責務不明）
function doEverything() {}

### ✅ OK
function fetchUser()
function formatUser()
function validateUser()

---

---

### ⑤ 型安全（10点）
---

### 41. __generated__使用

### ❌ NG（手書き型）
type User = {
  id: string
  name: string
}

### ✅ OK（Orvalなどの自動生成）
import { components } from "@/__generated__/api"

type User = components["schemas"]["User"]

---

### 42. 手書き型最小

### ❌ NG
type User = {
  id: string
  name: string
  email: string
}

### ✅ OK（生成型ベースで拡張）
type UserViewModel = {
  name: string
}

---

### 43. zod.validation.tsあり

### ❌ NG（バリデーションなし）
export async function createUser(data: any) {}

### ✅ OK
import { z } from "zod"

export const createUserSchema = z.object({
  name: z.string(),
  email: z.string().email()
})

---

### 44. validation実施

### ❌ NG
export async function createUser(data: any) {
  return fetch("/api/user", { method: "POST", body: JSON.stringify(data) })
}

### ✅ OK
export async function createUser(data: unknown) {
  const parsed = createUserSchema.parse(data)

  return fetch("/api/user", {
    method: "POST",
    body: JSON.stringify(parsed)
  })
}

---

### 45. anyなし

### ❌ NG
function userAssembler(data: any) {}

### ✅ OK
function userAssembler(data: User) {}

---

### 46. 型責務明確

### ❌ NG（全部同じ型）
type User = {
  id: string
  name: string
}

### ✅ OK（責務分離）
type UserResponse = components["schemas"]["User"]

type UserViewModel = {
  displayName: string
}

---

### 47. API一致

### ❌ NG（ズレてる）
type User = {
  id: number // APIはstring
}

### ✅ OK
type User = components["schemas"]["User"]

---

### 48. ランタイム対策

### ❌ NG（型だけ）
function handler(data: User) {}

### ✅ OK（実行時検証）
import { z } from "zod"

const schema = z.object({
  id: z.string()
})

function handler(data: unknown) {
  const parsed = schema.parse(data)
  return parsed
}

---

### 49. 型再利用

### ❌ NG
type UserA = { id: string }
type UserB = { id: string }

### ✅ OK
type BaseUser = { id: string }

type UserA = BaseUser
type UserB = BaseUser

---

### 50. 型破綻なし

### ❌ NG（循環・肥大）
type A = { b: B }
type B = { a: A }

### ✅ OK（分離）
type User = { id: string }
type Order = { userId: string }

---

---

### ⑥ RSC設計（10点）
---

### 51. 初期データはServer Componentで取得

### ❌ NG（Clientで取得）
"use client"

import { useUser } from "@/features/user/hooks/useUser"

export default function Page() {
  const { data } = useUser()
  return <div>{data?.name}</div>
}

### ✅ OK（RSCで取得）
import { getUser } from "@/lib/api"
import UserClient from "./UserClient"

export default async function Page() {
  const user = await getUser()
  return <UserClient user={user} />
}

---

### 52. Client Component最小化

### ❌ NG（全部Client）
"use client"

export default function Page() {
  return <div>Dashboard</div>
}

### ✅ OK（必要な部分だけ）
export default function Page() {
  return (
    <>
      <StaticHeader />
      <InteractiveButton />
    </>
  )
}

---

### 53. データ取得がUI直下にない

### ❌ NG
export function UserView() {
  const { data } = useUser()
  return <div>{data?.name}</div>
}

### ✅ OK
export function UserView({ user }: { user: User }) {
  return <div>{user.name}</div>
}

---

### 54. props経由でデータ受け渡し

### ❌ NG（グローバル依存）
const user = globalStore.user

### ✅ OK
export default async function Page() {
  const user = await getUser()
  return <UserView user={user} />
}

---

### 55. hooks依存していない

### ❌ NG（RSCでhooks）
export default function Page() {
  const { data } = useUser()
}

### ✅ OK
export default async function Page() {
  const user = await getUser()
}

---

### 56. SSR前提設計

### ❌ NG（CSR前提）
"use client"

export default function Page() {
  return <div>Loading...</div>
}

### ✅ OK
export default async function Page() {
  const data = await fetchData()
  return <div>{data.name}</div>
}

---

### 57. 純粋関数構成

### ❌ NG（副作用あり）
let cache = {}

export default async function Page() {
  cache.data = await fetchData()
}

### ✅ OK
export default async function Page() {
  const data = await fetchData()
  return <View data={data} />
}

---

### 58. 状態管理最小化

### ❌ NG
"use client"

const [data, setData] = useState()

### ✅ OK
export default async function Page() {
  const data = await fetchData()
}

---

### 59. RSC / CSR責務明確

### ❌ NG（混在）
"use client"

export default function Page() {
  const data = await fetchData()
  return <button onClick={() => alert(data)} />
}

### ✅ OK
// Server
export default async function Page() {
  const data = await fetchData()
  return <Client data={data} />
}

// Client
"use client"
export function Client({ data }) {
  return <button onClick={() => alert(data)} />
}

---

### 60. 副作用なし

### ❌ NG
export default async function Page() {
  await fetch("/api/log") // 副作用
}

### ✅ OK
export default async function Page() {
  const data = await fetchData()
  return <View data={data} />
}

---

---

### ⑦ fetchキャッシュ戦略（10点）
---

### 61. cache指定あり

### ❌ NG（デフォルト任せ）
await fetch("/api/user")

### ✅ OK
await fetch("/api/user", {
  cache: "force-cache"
})

---

### 62. no-store乱用なし

### ❌ NG（全部no-store）
await fetch("/api/user", {
  cache: "no-store"
})

### ✅ OK（必要な場合のみ）
await fetch("/api/user", {
  next: { revalidate: 60 }
})

---

### 63. revalidate設計あり

### ❌ NG
await fetch("/api/products")

### ✅ OK
await fetch("/api/products", {
  next: { revalidate: 300 } // 5分キャッシュ
})

---

### 64. ISR活用

### ❌ NG（毎回SSR）
export default async function Page() {
  const data = await fetch("/api/products", { cache: "no-store" })
}

### ✅ OK（ISR）
export const revalidate = 300

export default async function Page() {
  const data = await fetch("/api/products")
}

---

### 65. キャッシュキー設計

### ❌ NG（曖昧）
fetch(`/api/user`)

### ✅ OK（パラメータ含める）
fetch(`/api/user?id=${id}`)

---

### 66. データ鮮度設計

### ❌ NG（全部同じ）
revalidate: 60

### ✅ OK（用途別）
user → no-store  
master → revalidate: 3600  
analytics → revalidate: 10  

---

### 67. 重複防止

### ❌ NG
const a = await fetch("/api/user")
const b = await fetch("/api/user")

### ✅ OK（メモ化）
import { cache } from "react"

export const getUser = cache(async () => {
  const res = await fetch("/api/user")
  return res.json()
})

---

### 68. edge/runtime意識

### ❌ NG（Node前提）
export default async function Page() {
  const fs = require("fs")
}

### ✅ OK
export const runtime = "edge"

export default async function Page() {
  const res = await fetch("https://api.example.com")
}

---

### 69. キャッシュ破棄戦略

### ❌ NG（更新しても古いまま）
await updateUser()

### ✅ OK
import { revalidateTag } from "next/cache"

await updateUser()

revalidateTag("user")

---

### 70. API前提設計

### ❌ NG（直接Laravel）
await fetch("http://laravel/api/user")

### ✅ OK（BFF経由）
await fetch("/api/user")

---

---

### ⑧ Server Actions（10点）
### 71. mutationはServer Actions

### ❌ NG（ClientからAPI叩く）
"use client"

export async function onSubmit(data: any) {
  await fetch("/api/user", {
    method: "POST",
    body: JSON.stringify(data)
  })
}

### ✅ OK（Server Actions）
"use server"

export async function createUser(data: FormData) {
  await fetch(`${process.env.API_URL}/users`, {
    method: "POST",
    body: JSON.stringify({
      name: data.get("name")
    }),
    credentials: "include"
  })
}

### 基本ルール

- Query（参照系）
  - RSC から直接 fetch
  - `/api/*` Route Handlers 経由

- Mutation（更新系）
  - 原則 Server Actions
  - フォーム送信・UI操作起点の処理

### 注意

Server Actions は "安全" ではない。

- 認可（authorization）は別途必須
- 入力検証（zod 等）は必須
- 副作用の分離・冪等性を考慮する

---

### 72. API Route乱用なし

### ❌ NG（全部Route Handler）
app/api/user/route.ts に全部書く

### ✅ OK（Actionに寄せる）
app/actions/user.ts に集約

---

### 73. "use server"適切

### ❌ NG（つけてない）
export async function createUser() {}

### ✅ OK
"use server"

export async function createUser() {}

---

### 74. バリデーションあり

### ❌ NG
export async function createUser(data: any) {}

### ✅ OK
"use server"

import { z } from "zod"

const schema = z.object({
  name: z.string().min(1)
})

export async function createUser(data: unknown) {
  const parsed = schema.parse(data)
}

---

### 75. トランザクション考慮

### ❌ NG
await createUser()
await createProfile()

### ✅ OK（API側でトランザクション）
await fetch(`${API_URL}/user-with-profile`, {
  method: "POST"
})

---

### 76. エラーハンドリング

### ❌ NG
await fetch("/api/user")

### ✅ OK
const res = await fetch("/api/user")

if (!res.ok) {
  throw new Error("Failed to create user")
}

---

### 77. CSRF考慮

### ❌ NG
await fetch("/login", {
  method: "POST"
})

### ✅ OK
await fetch(`${API_URL}/sanctum/csrf-cookie`, {
  credentials: "include"
})

await fetch(`${API_URL}/login`, {
  method: "POST",
  credentials: "include"
})

---

### 78. 冪等性担保

### ❌ NG（多重送信）
await createUser()
await createUser()

### ✅ OK（idempotency key）
await fetch("/api/user", {
  method: "POST",
  headers: {
    "Idempotency-Key": crypto.randomUUID()
  }
})

---

### 79. DB直接アクセスなし

### ❌ NG（Next.jsからDB）
import { prisma } from "@/lib/db"

await prisma.user.create()

### ✅ OK（Laravel経由）
await fetch(`${API_URL}/users`, {
  method: "POST"
})

---

### 80. 小さい責務

### ❌ NG（全部やる）
export async function createUser() {
  // create
  // send mail
  // analytics
  // logging
}

### ✅ OK（分割）
export async function createUser() {}
export async function sendWelcomeMail() {}

---

---

### ⑨ レンダリング戦略（10点）
---

### 81. SSR / SSG / ISR 使い分け

### ❌ NG（全部SSR or 全部CSR）
export default async function Page() {
  const data = await fetch("/api/data", { cache: "no-store" })
}

### ✅ OK（用途別）
/** SSR（常に最新） */
await fetch("/api/user", { cache: "no-store" })

/** ISR（一定時間キャッシュ） */
await fetch("/api/products", { next: { revalidate: 300 } })

/** SSG（完全静的） */
export const dynamic = "force-static"

---

### 82. dynamic / static 適切

### ❌ NG
export const dynamic = "force-dynamic" // 何でもdynamic

### ✅ OK
// 静的ページ
export const dynamic = "force-static"

// 動的ページ
export const dynamic = "force-dynamic"

---

### 83. SEOはSSR

### ❌ NG（CSR）
"use client"

export default function Page() {
  return <div>Blog</div>
}

### ✅ OK（SSR）
export async function generateMetadata() {
  return {
    title: "Blog"
  }
}

export default async function Page() {
  const data = await fetch("/api/blog")
  return <div>{data.title}</div>
}

---

### 84. 管理画面はCSR寄せ

### ❌ NG（全部SSR）
export default async function AdminPage() {
  const data = await fetch("/api/admin", { cache: "no-store" })
}

### ✅ OK
"use client"

export default function AdminPage() {
  const { data } = useQuery({
    queryKey: ["admin"],
    queryFn: fetchAdmin
  })

  return <div>{data?.name}</div>
}

---

### 85. streaming設計

### ❌ NG（全部待つ）
export default async function Page() {
  const a = await fetchA()
  const b = await fetchB()
  return <View a={a} b={b} />
}

### ✅ OK（分割）
import { Suspense } from "react"

export default function Page() {
  return (
    <>
      <Suspense fallback={<div>Loading A...</div>}>
        <A />
      </Suspense>
      <Suspense fallback={<div>Loading B...</div>}>
        <B />
      </Suspense>
    </>
  )
}

---

### 86. 初期表示最適化

### ❌ NG（重い）
await fetch("/api/heavy-data")

### ✅ OK（軽量データ優先）
await fetch("/api/summary")

---

### 87. hydration最小化

### ❌ NG（全部Client）
"use client"

export default function Page() {
  return <HeavyComponent />
}

### ✅ OK（部分Client）
export default function Page() {
  return (
    <>
      <StaticContent />
      <InteractivePart />
    </>
  )
}

---

### 88. ページ単位設計

### ❌ NG（統一されてない）
すべて同じfetch戦略

### ✅ OK
dashboard → CSR  
blog → SSR  
landing → SSG  

---

### 89. fallback設計

### ❌ NG
return null

### ✅ OK
import { Suspense } from "react"

<Suspense fallback={<div>Loading...</div>}>
  <Component />
</Suspense>

---

### 90. ルート最適化

### ❌ NG（1ページに全部）
/dashboard に全機能

### ✅ OK
/dashboard
/dashboard/analytics
/dashboard/settings

---

---

### ⑩ Suspense / Streaming（10点）
---

### 91. Suspense使用

### ❌ NG（待ち）
export default async function Page() {
  const data = await fetchData()
  return <div>{data.name}</div>
}

### ✅ OK
import { Suspense } from "react"

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <User />
    </Suspense>
  )
}

---

### 92. loading.tsxあり

### ❌ NG（ローディングなし）
app/dashboard/page.tsx

### ✅ OK
app/dashboard/loading.tsx

export default function Loading() {
  return <div>Loading...</div>
}

---

### 93. error.tsxあり

### ❌ NG（エラー未対応）
throw new Error("error")

### ✅ OK
app/dashboard/error.tsx

"use client"

export default function Error({ error }: { error: Error }) {
  return <div>{error.message}</div>
}

---

### 94. skeleton設計

### ❌ NG
<div>Loading...</div>

### ✅ OK
export function Skeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-4 bg-gray-300 w-1/2 mb-2" />
      <div className="h-4 bg-gray-300 w-1/3" />
    </div>
  )
}

---

### 95. 部分レンダリング

### ❌ NG（全体待ち）
const a = await fetchA()
const b = await fetchB()

### ✅ OK
<Suspense fallback={<Skeleton />}>
  <A />
</Suspense>

<Suspense fallback={<Skeleton />}>
  <B />
</Suspense>

---

### 96. waterfall回避

### ❌ NG（逐次）
const a = await fetchA()
const b = await fetchB()

### ✅ OK（並列）
const [a, b] = await Promise.all([
  fetchA(),
  fetchB()
])

---

### 97. UX改善

### ❌ NG（固まる）
return <div>Loading...</div>

### ✅ OK（即表示）
return (
  <>
    <Header />
    <Suspense fallback={<Skeleton />}>
      <Content />
    </Suspense>
  </>
)

---

### 98. 遅延分離

### ❌ NG（重いコンポーネント直読み）
import Heavy from "./Heavy"

### ✅ OK
import dynamic from "next/dynamic"

const Heavy = dynamic(() => import("./Heavy"), {
  loading: () => <Skeleton />
})

---

### 99. streaming対応

### ❌ NG（全待ち）
export default async function Page() {
  const data = await fetchBig()
  return <View data={data} />
}

### ✅ OK
export default function Page() {
  return (
    <Suspense fallback={<Skeleton />}>
      <AsyncComponent />
    </Suspense>
  )
}

---

### 100. 非同期境界設計

### ❌ NG（境界なし）
export default async function Page() {
  const data = await fetchData()
}

### ✅ OK
<Suspense fallback={<Skeleton />}>
  <AsyncComponent />
</Suspense>

---

## React Query 利用指針（追記）

React Query を使ってよいケースを明示：

- 管理画面
- ユーザー操作により再取得が必要な UI
- リアルタイム性が高いデータ

**公開ページ・初期表示は RSC を優先**

---

## use client の考え方（補足）

- use client は悪ではない
- 「UIのために必要な最小単位」に閉じ込める

NG：ページ全体 Client
OK：ボタン・フォーム・ダイアログ単位

---

## レビュー運用ルール（追記）

### 採点目安
- 80点以上：OK（本番投入可）
- 60〜79点：要改善
- 〜59点：設計見直し

### レビューの目的
- 減点方式ではなく "事故を防ぐ" ための基準
- 原則を理解した上での例外は許容

---