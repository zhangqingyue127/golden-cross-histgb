const results = {
  "cross": [
    {
      "top_pct": "20.0",
      "estimator": "autogluon",
      "n_solid": "88077",
      "solid_win": "52.86",
      "solid_mean_net_pct": "1.168",
      "solid_median_net_pct": "0.429",
      "realistic_nav": "7249.86",
      "avg_holdings": "15.0",
      "fold_2026_mean": "-0.552",
      "per_fold_mean": "[1.569, 1.339, 1.53, 0.545, 0.208, 1.723, 1.988, -0.552]"
    },
    {
      "top_pct": "20.0",
      "estimator": "histgb",
      "n_solid": "88077",
      "solid_win": "52.63",
      "solid_mean_net_pct": "1.264",
      "solid_median_net_pct": "0.426",
      "realistic_nav": "6382.59",
      "avg_holdings": "15.0",
      "fold_2026_mean": "-0.327",
      "per_fold_mean": "[1.586, 1.414, 1.726, 0.624, 0.036, 1.966, 2.138, -0.327]"
    },
    {
      "top_pct": "20.0",
      "estimator": "lgb_baseline",
      "n_solid": "88077",
      "solid_win": "52.85",
      "solid_mean_net_pct": "1.21",
      "solid_median_net_pct": "0.427",
      "realistic_nav": "7406.55",
      "avg_holdings": "15.0",
      "fold_2026_mean": "-0.403",
      "per_fold_mean": "[1.646, 1.422, 1.639, 0.571, 0.202, 1.81, 1.907, -0.403]"
    },
    {
      "top_pct": "10.0",
      "estimator": "autogluon",
      "n_solid": "43592",
      "solid_win": "53.42",
      "solid_mean_net_pct": "1.355",
      "solid_median_net_pct": "0.477",
      "realistic_nav": "27265.62",
      "avg_holdings": "14.9",
      "fold_2026_mean": "-0.597",
      "per_fold_mean": "[1.592, 1.502, 1.956, 0.845, 0.336, 2.066, 2.035, -0.597]"
    },
    {
      "top_pct": "10.0",
      "estimator": "histgb",
      "n_solid": "43592",
      "solid_win": "53.02",
      "solid_mean_net_pct": "1.461",
      "solid_median_net_pct": "0.491",
      "realistic_nav": "18714.46",
      "avg_holdings": "14.9",
      "fold_2026_mean": "-0.29",
      "per_fold_mean": "[1.785, 1.578, 2.038, 0.923, 0.245, 2.154, 2.254, -0.29]"
    },
    {
      "top_pct": "10.0",
      "estimator": "lgb_baseline",
      "n_solid": "43592",
      "solid_win": "53.55",
      "solid_mean_net_pct": "1.386",
      "solid_median_net_pct": "0.503",
      "realistic_nav": "24368.85",
      "avg_holdings": "14.9",
      "fold_2026_mean": "-0.2",
      "per_fold_mean": "[1.81, 1.612, 2.0, 0.901, 0.38, 2.012, 1.797, -0.2]"
    }
  ],
  "auc": {
    "autogluon": [
      {
        "target": "beat_peers_to_death",
        "fold_year": "2019",
        "n": "47613",
        "oos_auc": "0.6043"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2020",
        "n": "49482",
        "oos_auc": "0.6258"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2021",
        "n": "54222",
        "oos_auc": "0.6219"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2022",
        "n": "57055",
        "oos_auc": "0.6249"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2023",
        "n": "64228",
        "oos_auc": "0.6294"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2024",
        "n": "67903",
        "oos_auc": "0.6527"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2025",
        "n": "74865",
        "oos_auc": "0.6038"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2026",
        "n": "29736",
        "oos_auc": "0.6151"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2019",
        "n": "47613",
        "oos_auc": "0.5889"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2020",
        "n": "49482",
        "oos_auc": "0.6046"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2021",
        "n": "54222",
        "oos_auc": "0.6091"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2022",
        "n": "57055",
        "oos_auc": "0.602"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2023",
        "n": "64228",
        "oos_auc": "0.5934"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2024",
        "n": "67903",
        "oos_auc": "0.6013"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2025",
        "n": "74865",
        "oos_auc": "0.5872"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2026",
        "n": "29736",
        "oos_auc": "0.6127"
      },
      {
        "target": "big_win_death",
        "fold_year": "2019",
        "n": "47613",
        "oos_auc": "0.5283"
      },
      {
        "target": "big_win_death",
        "fold_year": "2020",
        "n": "49484",
        "oos_auc": "0.5953"
      },
      {
        "target": "big_win_death",
        "fold_year": "2021",
        "n": "54222",
        "oos_auc": "0.5463"
      },
      {
        "target": "big_win_death",
        "fold_year": "2022",
        "n": "57055",
        "oos_auc": "0.6214"
      },
      {
        "target": "big_win_death",
        "fold_year": "2023",
        "n": "64228",
        "oos_auc": "0.5672"
      },
      {
        "target": "big_win_death",
        "fold_year": "2024",
        "n": "67910",
        "oos_auc": "0.6712"
      },
      {
        "target": "big_win_death",
        "fold_year": "2025",
        "n": "74865",
        "oos_auc": "0.5649"
      },
      {
        "target": "big_win_death",
        "fold_year": "2026",
        "n": "29736",
        "oos_auc": "0.5334"
      }
    ],
    "histgb": [
      {
        "target": "beat_peers_to_death",
        "fold_year": "2019",
        "n": "47613",
        "oos_auc": "0.6013"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2020",
        "n": "49482",
        "oos_auc": "0.6248"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2021",
        "n": "54222",
        "oos_auc": "0.6214"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2022",
        "n": "57055",
        "oos_auc": "0.625"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2023",
        "n": "64228",
        "oos_auc": "0.6293"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2024",
        "n": "67903",
        "oos_auc": "0.6502"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2025",
        "n": "74865",
        "oos_auc": "0.6038"
      },
      {
        "target": "beat_peers_to_death",
        "fold_year": "2026",
        "n": "29736",
        "oos_auc": "0.614"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2019",
        "n": "47613",
        "oos_auc": "0.5875"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2020",
        "n": "49482",
        "oos_auc": "0.6007"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2021",
        "n": "54222",
        "oos_auc": "0.6047"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2022",
        "n": "57055",
        "oos_auc": "0.6004"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2023",
        "n": "64228",
        "oos_auc": "0.5912"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2024",
        "n": "67903",
        "oos_auc": "0.6029"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2025",
        "n": "74865",
        "oos_auc": "0.5875"
      },
      {
        "target": "beat_peers_max",
        "fold_year": "2026",
        "n": "29736",
        "oos_auc": "0.599"
      },
      {
        "target": "big_win_death",
        "fold_year": "2019",
        "n": "47613",
        "oos_auc": "0.5392"
      },
      {
        "target": "big_win_death",
        "fold_year": "2020",
        "n": "49484",
        "oos_auc": "0.6005"
      },
      {
        "target": "big_win_death",
        "fold_year": "2021",
        "n": "54222",
        "oos_auc": "0.5665"
      },
      {
        "target": "big_win_death",
        "fold_year": "2022",
        "n": "57055",
        "oos_auc": "0.6316"
      },
      {
        "target": "big_win_death",
        "fold_year": "2023",
        "n": "64228",
        "oos_auc": "0.5503"
      },
      {
        "target": "big_win_death",
        "fold_year": "2024",
        "n": "67910",
        "oos_auc": "0.6466"
      },
      {
        "target": "big_win_death",
        "fold_year": "2025",
        "n": "74865",
        "oos_auc": "0.5516"
      },
      {
        "target": "big_win_death",
        "fold_year": "2026",
        "n": "29736",
        "oos_auc": "0.4579"
      }
    ]
  }
};
