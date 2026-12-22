type Link = {
  name: string
  href: string
  key: number
}

const navLinkItems: Link[] = [
  {
    key: 0,
    name: 'Hours of Operation',
    href: '#/hours_of_operation',
  },
  {
    key: 1,
    name: 'ISSUE: Waste Disposal',
    href: '#/waste_disposal',
  },
  {
    key: 2,
    name: 'Contact Us',
    href: '#/contact',
  },
]
const NavLinks = () => (
  <ul className="menu gap-2 p-0 text-base xl:menu-horizontal xl:justify-end max-xl:mt-2">
    {navLinkItems.map((navLink: Link) => (
      <div key={navLink.key}>
        <li>
          <a href={`#/${navLink.href}`}> {navLink.name}</a>
        </li>
      </div>
    ))}
  </ul>
)

export default NavLinks
