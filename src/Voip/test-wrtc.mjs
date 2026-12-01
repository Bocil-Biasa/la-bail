/**
 * La-Bail (LecyMD fork)
 * Customized & maintained by Nixzzy / Bocil-Biasa.
 * Fork of @rexxhayanasi/elaina-baileys (RexxHayanasi), itself a fork of WhiskeySockets/Baileys.
 * Not affiliated with, endorsed by, or sponsored by WhatsApp/Meta.
 */
import('@roamhq/wrtc')
  .then(m => {
    console.log('WRTC FILE OK')
    console.log('RTCPeerConnection:', typeof (m.default ?? m).RTCPeerConnection)
  })
  .catch(console.error)