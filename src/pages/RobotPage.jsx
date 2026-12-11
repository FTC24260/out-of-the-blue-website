import { useState } from 'react'
import { Box, ExternalLink, MousePointer2, Move3d, ZoomIn } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { ROBOT_MODEL, TEAM } from '../data/site'

const CONTROLS = [
  { icon: MousePointer2, text: 'Drag to orbit around the robot' },
  { icon: ZoomIn, text: 'Scroll or pinch to zoom' },
  { icon: Move3d, text: 'Right-drag or two-finger drag to pan' },
]

/* '/robot': the robot's Fusion model, embedded from Autodesk's viewer.
   The iframe only mounts after a click. The viewer pulls several MB of
   WebGL code and geometry, and an auto-loaded one would also swallow the
   scroll wheel of anyone just scrolling past it. */
export default function RobotPage() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <PageHeader eyebrow="Robot" title="Take a 3D tour of our robot">
        This is the same Fusion model the team designs and builds from. Spin
        it, zoom in, and see how it fits together.
      </PageHeader>

      <section className="section">
        <div className="container-x">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-panel/60 sm:aspect-video">
            {loaded ? (
              <iframe
                src={ROBOT_MODEL.embedUrl}
                title={`${TEAM.wordmark} robot, interactive 3D model`}
                className="absolute inset-0 h-full w-full"
                allow="fullscreen"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-center"
              >
                <Box
                  size={56}
                  className="text-azure transition-transform duration-300 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="btn-primary">Load 3D model</span>
                <span className="text-xs text-muted">
                  Opens Autodesk's 3D viewer · works best on a computer
                </span>
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {CONTROLS.map(({ icon: I, text }) => (
                <li key={text} className="flex items-center gap-2 text-sm text-muted">
                  <I size={16} className="shrink-0 text-azure" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
            <a
              href={ROBOT_MODEL.viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm text-azure hover:text-glow"
            >
              Open full screen in Autodesk
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
