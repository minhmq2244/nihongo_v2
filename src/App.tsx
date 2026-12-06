import { Suspense, lazy, useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { useSettings } from './store/settings'
import { Home } from './pages/Home'
import { Units } from './pages/Units'
import { UnitPage } from './pages/UnitPage'
import { KaiwaList, KaiwaTopicPage, KaiwaDialoguePage } from './pages/Kaiwa'
import { ExamList, ExamPage } from './pages/Exams'
import { SpeedSpeakingPage } from './pages/SpeedSpeaking'
import { SpeakingExamPage } from './pages/SpeakingExam'
import { PassiveListeningPage } from './pages/PassiveListening'
import { KanjiReviewPage } from './pages/KanjiReviewPage'
import { SettingsPage } from './pages/Settings'
import { Review } from './pages/Review'
import { StudyPlan } from './pages/StudyPlan'
import { LearningPath } from './pages/LearningPath'
import { LearningLesson } from './pages/LearningLesson'
import { Loading } from './components/ui'
import { SchoolCoursePage } from './pages/SchoolCoursePage'
import { japaneseVoices, onVoicesChanged, unlockSpeechOnFirstTap } from './lib/speech'

// pdf.js is large: load the PDF pages only when they are opened
const DocsList = lazy(() => import('./pages/Docs').then((m) => ({ default: m.DocsList })))
const DocReader = lazy(() => import('./pages/Docs').then((m) => ({ default: m.DocReader })))
const WorkbookPage = lazy(() => import('./pages/WorkbookPage').then((m) => ({ default: m.WorkbookPage })))

function useAppearance() {
  const { theme, fontSize, furigana } = useSettings()
  useEffect(() => {
    const root = document.documentElement
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
      root.classList.toggle('dark', dark)
    }
    apply()
    const mq = matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])
  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('fs-sm', 'fs-lg')
    if (fontSize !== 'base') root.classList.add(`fs-${fontSize}`)
  }, [fontSize])
  useEffect(() => {
    document.documentElement.classList.toggle('no-furi', !furigana)
  }, [furigana])
  useEffect(() => {
    japaneseVoices()
    return onVoicesChanged(() => japaneseVoices())
  }, [])
  useEffect(() => unlockSpeechOnFirstTap(), [])
}

export default function App() {
  useAppearance()
  return (
    <HashRouter>
      <Routes>
        <Route path="school-course" element={<SchoolCoursePage />} />
        <Route path="school-course/lesson-01" element={<SchoolCoursePage />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="units" element={<Units />} />
          <Route path="tong-on" element={<Navigate to="/review" replace />} />
          <Route path="kanji" element={<KanjiReviewPage />} />
          <Route path="u/:id" element={<Navigate to="ly-thuyet" replace />} />
          <Route path="u/:id/:tab" element={<UnitPage />} />
          <Route path="speed-speaking" element={<SpeedSpeakingPage />} />
          <Route path="speaking-exam" element={<SpeakingExamPage />} />
          <Route path="speaking-exam/:id" element={<SpeakingExamPage />} />
          <Route path="passive-listening" element={<PassiveListeningPage />} />
          <Route path="kaiwa" element={<KaiwaList />} />
          <Route path="kaiwa/:id" element={<KaiwaTopicPage />} />
          <Route path="kaiwa/:id/:did" element={<KaiwaDialoguePage />} />
          <Route path="exams" element={<ExamList />} />
          <Route
            path="exams/workbook"
            element={
              <Suspense fallback={<Loading />}>
                <WorkbookPage />
              </Suspense>
            }
          />
          <Route path="exams/:id" element={<ExamPage />} />
          <Route path="review" element={<Review />} />
          <Route path="study-plan" element={<StudyPlan />} />
          <Route path="learning-path" element={<LearningPath />} />
          <Route path="learning-path/:unitId/:section?" element={<LearningLesson />} />
          <Route path="docs" element={<Suspense fallback={<Loading />}><DocsList /></Suspense>} />
          <Route path="docs/:id" element={<Suspense fallback={<Loading />}><DocReader /></Suspense>} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
