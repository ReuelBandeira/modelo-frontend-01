import { SvgIcon, SvgIconProps } from "@mui/material";

export default function GoldenZoneIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      {...props}
      viewBox="0 0 2144.83 1823.47"
      sx={{
        width: 200,
        height: 200,
        ...props.sx, 
      }}
    >
      <path
        fill="#ffed00"
        d="m2143.96,978.05C2143.96,437.89,1664.12,0,1072.19,0c-254.58,0-488.44,81-672.3,216.31C156.27,395.59.42,670.21.42,978.05h2143.54Z"
      />
      <rect fill="#e30613" y="977.06" width="2144.83" height="846.41" />
      <path
        fill="#f36f00"
        d="m1686.49,977.06c0,338.44-274.41,612.81-612.92,612.81-145.59,0-279.33-50.75-384.47-135.53-139.32-112.33-228.45-284.4-228.45-477.28h1225.85Z"
      />
      {/* <path
        fill="#ffab3f"
        d="m1686.47,977.06c0-338.44-274.41-612.81-612.92-612.81-145.59,0-279.33,50.75-384.47,135.53-139.32-112.33-228.45-284.4-228.45-477.28h1225.85Z"
      /> */}
      <path
        fill="#1d71b8"
        d="m1074.48,977.06H460.14c0-226.99,123.43-425.15,306.85-531.05l307.48,531.05Z"
      />
      <path
        fill="#1d71b8"
        d="m1071.55,977.06h614.33c0-226.99-123.43-425.15-306.85-531.05l-307.48,531.05Z"
      />
      <path
        fill="#009640"
        d="m1072.27,977.77l307.17-532.03c-196.58-113.49-429.91-105.68-613.33.22l306.17,531.81Z"
      />
      <ellipse fill="#ca9e67" cx="1072.95" cy="978.05" rx="459.61" ry="153.2" />
      <circle fill="#683c11" cx="1072.95" cy="978.05" r="153.2" />

      {/* Letras das zonas */}
      <text
        style={{ fontSize: "75.48px", fontFamily: "MyriadPro-Regular, Myriad Pro" }}
        transform="translate(1054.02 218.18)"
      >
        <tspan x="0" y="0">
          B
        </tspan>
      </text>
      <text
        style={{ fontSize: "73.72px", fontFamily: "MyriadPro-Regular, Myriad Pro" }}
        transform="translate(1921.51 1375.51)"
      >
        <tspan x="0" y="0">
          D
        </tspan>
      </text>
      <text
        style={{ fontSize: "73.72px", fontFamily: "MyriadPro-Regular, Myriad Pro" }}
        transform="translate(214.76 1375.51)"
      >
        <tspan x="0" y="0">
          D
        </tspan>
      </text>
      <text
        style={{ fontSize: "78.95px", fontFamily: "MyriadPro-Regular, Myriad Pro" }}
        transform="translate(1051.17 1466.34)"
      >
        <tspan x="0" y="0">
          C
        </tspan>
      </text>
      <text
        style={{ fontSize: "70.59px", fontFamily: "MyriadPro-Regular, Myriad Pro" }}
        transform="translate(1433.58 744.75)"
      >
        <tspan x="0" y="0">
          A
        </tspan>
      </text>
      <text
        style={{ fontSize: "70.59px", fontFamily: "MyriadPro-Regular, Myriad Pro" }}
        transform="translate(669.94 744.75)"
      >
        <tspan x="0" y="0">
          A
        </tspan>
      </text>
      <text
        style={{ fontSize: "66.63px", fontFamily: "MyriadPro-Regular, Myriad Pro" }}
        transform="translate(1035.85 587.54)"
      >
        <tspan x="0" y="0">
          AA
        </tspan>
      </text>
    </SvgIcon>
  );
}
