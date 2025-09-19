
 import { default as HomeIcon} from "@/assets/icons/home.svg?react";
 import { default as SettingsIcon} from "@/assets/icons/settings.svg?react";

type IconName = 'home' | 
'settings';

type IconProps = React.SVGProps<SVGSVGElement> & {
  name: IconName
}

function Sprite({ name, ...props }: IconProps) {
  switch (name) {
    case 'home':
      return <HomeIcon {...props}/>
    case 'settings':
      return <SettingsIcon {...props}/>
    default:
      return <></>;
  }

}

export const Icon = ({ name, ...props }: IconProps) => (
     <Sprite name={name} {...props} />
//   <svg
//     {...props}
//     aria-hidden="true"
//   >
//      <use href={`#icon-${name}`} /> 
//   </svg>
)

// Example usage: <Icon name="home" size={32} className="text-blue-500" />

