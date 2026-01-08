const queue = [];
let processing = false;

export function enqueueJob(job) {
  queue.push(job);
  processQueue();
}

function processQueue() {
  if (processing || queue.length === 0) {
    return;
  }

  const nextJob = queue.shift();
  processing = true;

  nextJob()
    .catch((error) => {
      console.error('[Intake] job failed', error);
    })
    .finally(() => {
      processing = false;
      processQueue();
    });
}
