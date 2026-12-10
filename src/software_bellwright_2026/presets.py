"""Named sample presets. Values are examples for the write-up."""

PRESETS = {
    'Resource Tracker': 'Resource Tracker for Bellwright.',
    'Village Planner': 'Bellwright entry called Village Planner.',
    'Bandit Radar': 'Bandit Radar for Bellwright.',
}


def names():
    return list(PRESETS)


def get(name):
    return PRESETS[name]
# rfnt-c70e
